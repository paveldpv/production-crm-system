//const schema = require(`../DB/dbSchema`)
const DB_CONFIG = require("../DB/idMongoDB");
const mongoose = require("mongoose");
mongoose.connect(DB_CONFIG.URL_DB);
//const db = mongoose.model(`datas`,schema)

const historyOrdersSchema = require("./../DB/dbSchemaHistoryOrders");
const dbHistory = mongoose.model("historyorders", historyOrdersSchema);

const getHistory = async (limStart, LimEnd, performersID = [], searchValue) => {
  let regExp = searchValue ? new RegExp([searchValue], "i") : new RegExp(``);
  let res = { data: [], dataLength: 0 };
  let historyOrder = [];
  if (performersID.length === 0) {
    let dataOrders = await dbHistory.find({}).find({ order: { $regex: regExp } }).sort({dateEnd:-1})
    historyOrder = JSON.parse(JSON.stringify(dataOrders));
  } else {
    let dataOrders = await dbHistory.find({ ["performer.id"]: performersID }).find({ order: { $regex: regExp } }).sort({dateEnd:-1});
    historyOrder = JSON.parse(JSON.stringify(dataOrders));
  }

  res.data = historyOrder.slice(limStart, LimEnd > historyOrder.length - 1 ? historyOrder.length : LimEnd);
  res.dataLength = historyOrder.length;
  return res;
};
const getHistorySearch = async (order) => {};

const removeOrder = () => {};

const addHistoryOrder = async (order) => {
  try {    
    const ControllerPerformer = require("./Performer");
    const dataPerformer = await ControllerPerformer.getPerformerFromId(order.performer.id);
    if (dataPerformer.keyTable) {
      const ControllerGoogleSheet = require("./GoogleSheets/GoogleSheets");
      ControllerGoogleSheet.addCompletedOrder(dataPerformer.keyTable, [order]);
    }
    const history = new dbHistory(order);
    history.save();
  } catch (error) {
    console.log(error);
  }
};
const getThisOrder = async (name) => {};

const getDeltaTime = async (arrData) => {
  
  let reg = arrData.name.replace(/ /g, "").split(``).join(`.*`);
  let regEx = new RegExp(reg, `i`);
  let deltaTime = await dbHistory.find(
    { order: { $regex: regEx }, [`performer.id`]: arrData.IDPerformers },
    { deltaTime: 1, [`performer.id`]: 1 }
  );
  let result = [];
  deltaTime.forEach((el) => {
    let idIndex = result.findIndex((t) => t.id == el.performer.id);
    if (result.length == 0 || idIndex == -1) {
      result.push({
        id: el.performer.id,
        deltaTime: [el.deltaTime],
      });
    } else {
      result[idIndex].deltaTime.push(el.deltaTime);
    }
  });
  return result;
};
const ControllerHistoryOrder = {
  addHistoryOrder,
  getHistory,
  getDeltaTime,
};

module.exports = ControllerHistoryOrder;
