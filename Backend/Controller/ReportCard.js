const Logger = require("../Logs/Logger");
const DB_CONFIG = require("../DB/idMongoDB");
const mongoose = require("mongoose");
mongoose.connect(DB_CONFIG.URL_DB);

const reportCardSchema = require("./../DB/dbSchemaReportCard");
const dbReportCard = mongoose.model("reportcard", reportCardSchema);

const updateReportCard = async ({ currentDate, dataMonth }) => {
  try {
    const examinationReportCard = await dbReportCard.find({ currentDate: currentDate });

    if (examinationReportCard.length != 0) {
      const updateReportCard = await dbReportCard.updateOne(
        {
          currentDate: currentDate,
        },
        { $set: { dataMonth: dataMonth } }
      );

      console.log(`update calendar report Card`);
      return {
        success: true,
        message: "данные обновлены",
      };
    } else {
      const newReportCard = new dbReportCard({ currentDate, dataMonth });
      await newReportCard.save();
      console.log(`create new Report card`);
      return {
        success: true,
        message: "Создан Календарь",
      };
    }
  } catch (error) {
    Logger.generalError.log({
      level: "error",
      message: `error update report card ,date: ${currentDate}, error : ${error}`,
    });
    return {
      success: false,
      message: "ошибка записи данных в БД",
    };
  }
};

const getReportCardByDate = async (currentDate) => {
  
  try {
    const dataReportCard = await dbReportCard.findOne({ currentDate: currentDate });

    return { success: true, dataReportCard };
  } catch (error) {
    Logger.generalError.log({
      level: "error",
      message: `error get report card ,date : ${currentDate},error :${error}`,
    });
    return { success: false };
  }
};

const ControllerReportCard = {
  updateReportCard,
  getReportCardByDate,
};

module.exports = ControllerReportCard;
