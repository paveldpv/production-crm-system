const DB_CONFIG = require("../DB/idMongoDB");
const mongoose = require("mongoose");
mongoose.connect(DB_CONFIG.URL_DB);

const mapPlacesSchema = require("./../DB/dbSchemaMapPlacesAssembly");
const { log } = require("winston");
const dbPlaces = mongoose.model("placesassembly", mapPlacesSchema);

const submitPlace = async (places) => {
  try {
    const changePlace = await dbPlaces.find({ idPlace: places.idPlace });
    if (changePlace.length === 0) {
      //add new palace
      console.log(`new place`);
      const result = await dbPlaces.insertMany(places);
      return result ? { addNewPlace: true } : false;
    } else {
      console.log(`update palce`);
      //update place
      const result = await dbPlaces.updateOne({ idPlace: places.idPlace }, places);
      return result ? { update: true } : false;
    }
  } catch (error) {
    console.log(`error submit or update PLACE`, error);
    return false;
  }
};

const updateStatusMachine = async (idMachine, useful, colors = []) => {
  // обновляем сборочное место в качестве второго аргумента передает useful - false значит что станок более не используется и если на площадке все сбророчные места не испольузются то оно тоже метится как useful - false - и тогда его можно удалить
  const colorsToPlace = colors.reduce((accum, color) => {
    return { ...accum, ...{ [color.typeUnit]: color.hexColor } };
  }, {});
  if (useful) {
    const updateStatus = await dbPlaces.findOneAndUpdate(
      { "data.id": idMachine },
      { $set: { "data.$.useful": useful, "data.$.colors": colorsToPlace, useful: useful } }
    );
  } else {
    const randomColor = require("./../config/function/getRandomColor")();
    const randomColorMAchine = {
      fillBase: randomColor,
      fillCarrier: randomColor,
      fillGearBox: randomColor,
      fillTailstock: randomColor,
      fillApron: randomColor,
      fillHeadstock: randomColor,
    };
    const updateStatusDisable = await dbPlaces.findOneAndUpdate(
      { "data.id": idMachine },
      { $set: { "data.$.useful": useful, "data.$.colors": randomColorMAchine } }
    );
    const checkStatusPlace = updateStatusDisable.data.some((el) => el.id != idMachine && el.useful === true);
    if (!checkStatusPlace) {
      updateStatusDisable.useful = false;
      updateStatusDisable.save();
    } else {
      updateStatusDisable.save();
    }
    return randomColor;
  }
};
const deleteMachine = async (idMachine) => {
  const Logger = require("./../Logs/Logger");
  try {
    //console.log(`ID delete machine`,idMachine);
    const deleteMachine = await dbPlaces.findOneAndUpdate(
      { "data.id": idMachine },
      { $pull: { data: { id: idMachine } } }
    );
    return (
      deleteMachine && {
        success: true,
      }
    );
    //console.log(deleteMachine);
  } catch (error) {
    Logger.generalError.log({
      level: `error`,
      message: `error delete machine on place ,idMachine: ${idMachine},error: ${error}`,
    });
  }
};

const getPlaces = async (idPlaces) => {
  try {
    if (idPlaces) {
      const ControllerContract = require("./Contract");

      let dataPlaces = await dbPlaces.findOne({ idPlace: idPlaces });

      const idsResponseMachine = dataPlaces.data.map((el) => el.id);
      const dataServiceParamsContract = await ControllerContract.getServiceParamsContract(idsResponseMachine);
      if (!dataServiceParamsContract.response) return dataPlaces;

      const dataWithDescription = dataPlaces.data.map((place) => ({
        ...place._doc,
        description: dataServiceParamsContract.data.find((el) => el.idCurrentMachine === place.id)?.data?.service,
      }));

      return { ...dataPlaces._doc, data: dataWithDescription  };
    } else {
      return await dbPlaces.find();
    }
  } catch (error) {
    console.log(`error get Places`, error);
    return false;
  }
};

const deletePlace = async (idPlace) => {
  try {
    const res = await dbPlaces.deleteOne({ idPlace: idPlace });
    return res ? true : false;
  } catch (error) {
    console.log(`error delete place ,idPlace ${idPlace}`, error);
    return false;
  }
};

const ControllerPlace = {
  submitPlace,
  getPlaces,
  deletePlace,
  updateStatusMachine,
  deleteMachine,
};

module.exports = ControllerPlace;
