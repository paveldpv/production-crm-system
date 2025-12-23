const DB_CONFIG = require("../DB/idMongoDB");
const mongoose = require("mongoose");
mongoose.connect(DB_CONFIG.URL_DB);

const pricesSchema = require("./../DB/dbSchemaPrices");
const dbPrices = mongoose.model("prices", pricesSchema);

const ControllerPerformers = require("./../Controller/Performer");
const ControllerHistoryOrder = require("./../Controller/HistoriOrders");

const moment = require("moment");
const cliProgress = require("cli-progress");

const getSrcDetail = require("./../config/function/getSrcDetail");
const getFullName = require(`./../config/function/getFullName`);
const getNameOrNumber = require("./../config/function/getNameOrNumber");
const getUnitDetail = require("../config/function/getUnitDetail");
const getValidPrice = require("./../config/function/getvalidPrcie");
const getValidNumberForPrice = require('./../config/function/getValidNumberForPrice')

const getMachineFromPrice = (price = []) => {
  let machine = price.map((el) => {
    return el.position.unit.machine;
  });
  return [...new Set(machine)];
};
const getUnitFromPrice = (price = []) => {
  let unit = price.map((el) => {
    return el.position.unit.unit;
  });
  return [...new Set(unit)];
};
//====controllers=====//
const addPrice = async (price = [], idPerformer) => {
  const loadBar = new cliProgress.SingleBar(
    {},
    cliProgress.Presets.shades_classic
  );
  loadBar.start(price.length - 1, 0);
  let res = false;
  try {
    const currentPerformer = await ControllerPerformers.getPerformerFromId(
      idPerformer
    );
    
    const priceDB = price.map((detail, index) => {
      
      loadBar.increment();
      
      let src = detail.number && getSrcDetail(getValidNumberForPrice(detail.number));
      
      let fullName = src
        ? getNameOrNumber(getFullName(src)).name
        : detail.number || `нет номера или имени`;
      let position = {
        numberInSpec: src
          ? getNameOrNumber(getFullName(src)).number
          : "не опеределен",
        unit: src
          ? getUnitDetail(src)
          : { machine: "станок не определен", unit: "узел не найден" }, //[]
      };
      
      return {
        initialNameDetail:detail.number,
        nameDetail: fullName,
        src: src,
        position: position,
        price: getValidPrice(detail.price)||0,
        priceCash:detail.priceCash && getValidPrice(detail.priceCash),
        priceVAT:detail.priceVAT && getValidPrice(detail.priceVAT),
        dateCreate: moment().format(`L`),
        performer: currentPerformer,
        id: idPerformer,
      };
    });
    
    await dbPrices.insertMany(priceDB);
    loadBar.stop();
    console.log(`прайс обработан и загружен`);

    currentPerformer.price = true;
    await ControllerPerformers.addNewPerformers(idPerformer, currentPerformer);
    res = true;
  } catch (error) {
    console.log(error);
  }
  return res;
};

const getPriceAll = async () => {
  return [];
};

const searchPrices = async (params) => {
  //
  console.log(params);
  let nameDetail = params.nameDetail;
  //let regEx = new RegExp([nameDetail], "i");
  let reg = nameDetail.replace(/ /g, "").split(``).join(`.*`);
  let regEx = new RegExp(reg, `i`);
  console.log(regEx);
  let resultPricesDB = await dbPrices.find({ nameDetail: { $regex: regEx } });
  let IDPerformers = resultPricesDB.map((el) => el.performer.id);
  console.log(IDPerformers);
  let deltaTimes = await ControllerHistoryOrder.getDeltaTime({
    name: nameDetail,
    IDPerformers,
  }); //[]
  console.log(deltaTimes);
  let result = JSON.parse(JSON.stringify(resultPricesDB));

  deltaTimes.forEach((deltaT) => {
    result.forEach((prices) => {
      if (deltaT.id === prices.performer.id) {
        //   console.log(deltaT.deltaTime);
        prices.averageTime =
          deltaT.deltaTime.reduce((a, b) => a + b) / deltaT.deltaTime.length; //вычисляем среднее значение времени заказа
        return prices;
      } else {
        return prices;
      }
    });
  });

  return result;
};

const getPriceIDPerformer = async (params) => {
  let res = {
    machineData: [],
    unitData: [],
    priceData: [],
  };

  const IDPerformer = params.IDPerformer;
  const currentMachine = params.machine;
  const currentUnit = params.unit;
  const nameDetail = params.nameDetail;

  let regEx = new RegExp([nameDetail], "i");

  let machine = await dbPrices.find(
    { id: IDPerformer, nameDetail: { $regex: regEx } },
    { position: 1 }
  );
  res.machineData = getMachineFromPrice(machine);

  if (currentMachine) {
    unit = await dbPrices.find(
      {
        id: IDPerformer,
        [`position.unit.machine`]: currentMachine,
        nameDetail: { $regex: regEx },
      },
      { position: 1 }
    );

    res.unitData = getUnitFromPrice(unit);
  }

  if (currentMachine && currentUnit) {
    let price = await dbPrices.find({
      id: IDPerformer,
      [`position.unit.machine`]: currentMachine,
      [`position.unit.unit`]: currentUnit,
      nameDetail: { $regex: regEx },
    });
    res.priceData = price;
  }
  return res;
};

const redactPriceDetail = async (updatePriceDetail) => {
  let id = updatePriceDetail.id;
  let data = updatePriceDetail.data;
  console.log(updatePriceDetail.data);
  res = false;
  try {
    let result = await dbPrices.findByIdAndUpdate(id, {
      $set: {
        price: data.price,
        priceCash: data.priceCash,
        priceVAT: data.priceVAT,
        initialNameDetail:data.initialNameDetail,
        position:data.position,
        nameDetail:data.nameDetail,
        src:data.src
      },
    });
    return (res = true);
  } catch (error) {
    console.log(error);
    return res;
  } finally {
    return res;
  }
};

const removePrice = async (idPerformer) => {
  let res = false;
  try {
    let performer = await ControllerPerformers.getPerformerFromId(idPerformer);
    performer.price = false;
    await ControllerPerformers.addNewPerformers(idPerformer, performer);
    let resultRemoveDBPrice = await dbPrices.deleteMany({ id: idPerformer });
    console.log(resultRemoveDBPrice);
    res = true;
  } catch (error) {
    throw error;
  }
  return res;
};

const addNewDetailToPrice = async ({ newDetail, newPrice, IDPerformer }) => {
  let res = false;
  try {
    let currentPerformer = await ControllerPerformers.getPerformerFromId(
      IDPerformer
    );
    let src = newDetail && getSrcDetail(newDetail);
    let fullName = src
      ? getNameOrNumber(getFullName(src)).name
      : newDetail || `нет номера или имени`;
    let position = {
      numberInSpec: src
        ? getNameOrNumber(getFullName(src)).number
        : "не опеределен",
      unit: src
        ? getUnitDetail(src)
        : { machine: "станок не определен", unit: "узел не найден" }, //[]
    };
    let newPriceDetail = {
      initialNameDetail:newDetail,
      nameDetail: fullName,
      src: src,
      position: position,
      price: getValidPrice(newPrice),
      dateCreate: moment().format(`L`),
      performer: currentPerformer,
      id: IDPerformer,
    };
    await dbPrices.insertMany(newPriceDetail);
    console.log(`add to db new Price: name: ${newDetail},price: ${newPrice}`);
    return (res = {
      success: true,
      data: newPriceDetail.position.unit,
    });
  } catch (error) {
    return (res = {
      success: false,
    });
  }
};

const deleteDetail = async (IDDetail) => {
  let res = false;
  try {
    await dbPrices.findByIdAndDelete(IDDetail);
    res = true;
    return res;
  } catch (error) {
    console.error(error);
    return res;
  }
};

const getPiceDetailFromID = async (IDDetail) => {
  try {
    return (result = await dbPrices.findById(IDDetail));
  } catch (error) {
    console.log(error);
  }
};

const ControllerPrice = {
  addPrice,
  searchPrices,
  getPriceAll,
  removePrice,
  getPriceIDPerformer,
  addNewDetailToPrice,
  deleteDetail,
  getPiceDetailFromID,
  redactPriceDetail,
};

module.exports = ControllerPrice;
