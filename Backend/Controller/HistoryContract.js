const schema = require("./../DB/dbSchemaHistoryContract");
const DB_CONFIG = require("../DB/idMongoDB");
const mongoose = require("mongoose");
mongoose.connect(DB_CONFIG.URL_DB);
const dbHistoryContract = mongoose.model(`historyContract`, schema);
const Logger = require("./../Logs/Logger");
const uinqid = require("uniqid");

const getHistoryContract = async (params = { startScope: 0, endScope: 10 }) => {
  try {
    const countContract = (await dbHistoryContract.find()).length;
    const data = await dbHistoryContract
      .find()
      .skip(params.startScope)
      .limit(params.endScope - params.startScope);

    return {
      data: data,
      success: true,
      allCountContract: countContract,
      viewContract: params,
    };
  } catch (error) {
    Logger.generalError.log({ level: "error", message: `error get history , params :${params}, error : ${error}` });
    return {
      success: false,
      data: [],
    };
  }
};
const addNewHistoryContract = async (data) => {
  try {
    const historyContract = new dbHistoryContract({ ...data, id: uinqid() });
    historyContract.save();
  } catch (error) {
    Logger.generalError.log({ level: "error", message: `error add new history contract error = = =  ${error}` });
  }
};

const removeHistoryContract = async (id) => {
  try {
    const removeHistoryContract = await dbHistoryContract.deleteOne({ id: id });
    return true;
  } catch (error) {
    Logger.generalError.log({ level: "error", message: `error remove history contract error = = =  ${error}` });
    return false;
  }
};
const getFullInformation = async (idContract) => {
  try {
    const result = await dbHistoryContract.findOne({ id: idContract });

    return {
      success: true,
      data: result,
    };
  } catch (error) {
    Logger.generalError.log({
      level: "error",
      message: `error get full information history contract , ID contract = ${idContract},error = ${error}`,
    });
    return {
      success: false,
      data: null,
    };
  }
};
const ControllerHistoryContract = {
  getHistoryContract,
  addNewHistoryContract,
  removeHistoryContract,
  getFullInformation,
};
module.exports = ControllerHistoryContract;
