const schema = require("../DB/dbSchemaContract");
const DB_CONFIG = require("../DB/idMongoDB");
const mongoose = require("mongoose");
mongoose.connect(DB_CONFIG.URL_DB);
const dbContract = mongoose.model(`contracts`, schema);

const Logger = require("../Logs/Logger");
const employeeNotificationInTelegram = require("./../config/function/EmployeeNotificationInTelegram");


const submitContract = async ({ idContract, idCurrentMachine, data }) => {
  const ControllerEmployee = require("./Employee");
  const ControllerPlace = require("./Place");

  try {
    const changeContract = await dbContract.findOne({ idContract: idContract });
    const messageInfoMachineToTelegram =
      await require("./../config/function/MessageInfoMachineToTelegram")(data);
    const botEmployee = require("./../config/telegramBotEmployee");
    const idGroupRSPK = require("./../config/idChanel").rspkEmployee;

    if (changeContract) {
      const newEmployee = data.performingStaff;
      const oldEmployee = changeContract.data.performingStaff;
      if (newEmployee.length != 0) {
        //уведомляем только тех сотрдниуков которые были добавлены путем вычитания массива новых из старых
        const updateNotificationEmployee = newEmployee.filter((el) => !oldEmployee.includes(el));
        //надо завпросить по данному ИД давнные о предоставлении разрешения отпрлять сообщение в телеге и id телеграма
        const IDsTelegramEmployees = await ControllerEmployee.checkAllowNotify(
          updateNotificationEmployee
        );
        employeeNotificationInTelegram(IDsTelegramEmployees, messageInfoMachineToTelegram);
      }

      const updateMessageInTelegram = botEmployee.editMessageText(messageInfoMachineToTelegram, {
        chat_id: idGroupRSPK,
        message_id: Number(changeContract.idMessageInTelegram),
      });

      const updateContact = await dbContract.updateOne(
        { idContract: idContract },
        { $set: { data: data } }
      );
      const updatePlace = await ControllerPlace.updateStatusMachine(
        idCurrentMachine,
        true,
        data.technicalSpecification.colorsMachine
      );

      Logger.generalInfo.log({ level: "info", message: `обновлен контракт ID ${idContract}  ` });
      return {
        success: true,
        done: `UPDATE`,
      };
    }

    const messageInTelegram = await botEmployee.sendMessage(
      idGroupRSPK,
      messageInfoMachineToTelegram
    );
    const idMessageInTelegram = messageInTelegram.message_id;

    const newContract = new dbContract({ idCurrentMachine, idContract, data, idMessageInTelegram });
    await newContract.save();

    const updatePlace = await ControllerPlace.updateStatusMachine(
      idCurrentMachine,
      true,
      data.technicalSpecification.colorsMachine
    ); //обновляем место где сохранен на котором будет выполнятся котркат ( передаем ид станка ,правда - котракт добовляется ,и обновляем цвета станка)

    const IDsTelegramsEmployee = await ControllerEmployee.checkAllowNotify(data.performingStaff); //получаем из базы всех у кого есть разрешение на рассклыку им задач по телеграмму

    employeeNotificationInTelegram(IDsTelegramsEmployee, messageInfoMachineToTelegram);

    Logger.generalInfo.log({
      level: "info",
      message: `добавлен новый контракт ID ${idContract}  `,
    });
    return {
      success: true,
      done: `NEW_CONTRACT`,
    };
  } catch (error) {
    Logger.generalError.log({
      level: "error",
      message: `ошибка добовления нового контракта -- ${error}`,
    });
    return {
      success: false,
      done: `ERROR`,
    };
  }
};

const removeEmployee = async (idEmployee) => {
  //удаляет сотрудника из всех активных контрактов
  try {
    const checkEmployee = await dbContract.updateMany(
      { "data.performingStaff": idEmployee },
      { $pull: { "data.performingStaff": idEmployee } }
    );
    return true;
  } catch (error) {
    Logger.generalError.log({
      level: "error",
      message: `error remove employee to contract ,id employee ${idEmployee}`,
    });
    return false;
  }
};
const removeContract = async (idContract) => {
  const ControllerPlace = require("./Place");
  try {
    const botEmployee = require("./../config/telegramBotEmployee");
    const idGroupRSPK = require("./../config/idChanel").rspkEmployee;
    const removeContract = await dbContract.findOneAndDelete({ idContract: idContract }); //удаляем контракт
    botEmployee.deleteMessage(idGroupRSPK, removeContract.idMessageInTelegram);

    const updatePlace = await ControllerPlace.updateStatusMachine(
      removeContract.idCurrentMachine,
      false
    ); // обновляем сборочное место в качестве второго аргумента передает useful - false значит что станок более не используется и если на площадке все сбророчные места не испольузются то оно тоже метится как useful - false - и тогда его можно удалить

    const deleteMachine = await ControllerPlace.deleteMachine(removeContract.idCurrentMachine); // удаляем станок со сборочного места

    Logger.generalInfo.log({ level: "info", message: `удален котракт ${idContract}` });
    return {
      success: true,
      syncColor: updatePlace,
    };
  } catch (error) {
    Logger.generalError.log({
      level: "error",
      message: `error remove contract ID ${idContract} error = = = ${error}`,
    });
  }
};
const endContract = async (idContract) => {
  const ControllerEmployee = require("./Employee");
  const ControllerHistoryContract = require("./HistoryContract");
  const ControllerPlace = require("./Place");
  const botEmployee = require("./../config/telegramBotEmployee");
  const idGroupRSPK = require("./../config/idChanel").rspkEmployee;
  try {
    const endContract = await dbContract.findOneAndDelete({ idContract: idContract });
    botEmployee.deleteMessage(idGroupRSPK, endContract.idMessageInTelegram);
    botEmployee.sendMessage(
      idGroupRSPK,
      `контракт заверешен номер станка ${endContract.data.service[0].value}`
    );
    if (endContract.data.performingStaff.length != 0) {
      const employees = await ControllerEmployee.getEmployeesOnParams({
        id: endContract.data.performingStaff,
      });
      await ControllerHistoryContract.addNewHistoryContract({ ...endContract.data, employees });
    } else {
      await ControllerHistoryContract.addNewHistoryContract({ ...endContract.data });
    }
    const updatePlace = await ControllerPlace.updateStatusMachine(
      endContract.idCurrentMachine,
      false
    );
    const deleteMachine = await ControllerPlace.deleteMachine(endContract.idCurrentMachine);

    return {
      success: true,
      syncColor: `#8bbfcc`,
    };
  } catch (error) {
    Logger.generalError.log({
      level: "error",
      message: `error end contract ID ${idContract} error = = = ${error}`,
    });
  }
};

const getContract = async (params) => {
  try {
    const result = await dbContract.find(params);

    return {
      success: true,
      data: result,
    };
  } catch (error) {
    Logger.generalError.log({
      level: "error",
      message: `ошибка запроса контракта с параметрами  -- ${params} -- ошибка -- ${error}`,
    });
  }
};
const analysisContract = async (typeFile, data) => {
  const cliProgress = require("cli-progress");
  const loadBar = new cliProgress.SingleBar({}, cliProgress.Presets.shades_classic);
  const getPreviewContract = require("./../Class/AnalysisContract/getPreviewContract");
  const previewContract = await getPreviewContract(typeFile, data);
  loadBar.start(7, 0);
  const service = previewContract.getService();
  loadBar.increment();
  const dateContract = previewContract.getDateContract();
  loadBar.increment();
  const executorInfo = previewContract.getExecutorInfo();
  loadBar.increment();
  const buyerInfo = previewContract.getBuyerInfo();
  loadBar.increment();
  const technicalSpecification = previewContract.getTechnicalSpecification();
  loadBar.increment();
  const startWorkInBuyer = previewContract.getStartWorkInBuyer();
  loadBar.increment();
  const sparePath = previewContract.getSparePath();
  loadBar.increment();
  return {
    service,
    dateContract,
    executorInfo,
    buyerInfo,
    technicalSpecification,
    startWorkInBuyer,
    sparePath,
  };
};
const getServiceParamsContract = async (ids = []) => {
  try {
    if (ids.length == 0) return { response: false };
    const dataServiceParams = await dbContract.find(
      { idCurrentMachine: ids },
      { _id: 0, "data.service": 1, idCurrentMachine: 1 }
    );
    return { response: true, data: dataServiceParams };
  } catch (error) {
    Logger.generalError.log({
      level: "error",
      message: `error get service params,get idS = ${ids},error : ${error}`,
    });
    return { response: false };
  }
};


const getContractForDashBoard = async () => {
  try {
    const contracts = await dbContract.find(
      {},
      { "data.dateContract": 1, "data.service": 1,'data.technicalSpecification.colorsMachine':1 }
    );
    if (contracts.length == 0) {
      return {
        success: true,
        message: "contract not found",
        data: [],
      };
    }
    const getStatusFromPeriodContract = require("./../config/function/getStatusFromPeriodContract");
    return {
      success: true,
      message: "ok",
      data: contracts.map((contract) => ({
        ...contract._doc,
        dateProgress: getStatusFromPeriodContract({
          startDate: contract.data.dateContract[0].value,
          endDate: contract.data.dateContract[1].value,
        }),
      })),
    };
  } catch (error) {
    Logger.generalError.log({
      level: "error",
      message: `error get all contract for dash board, error :${error}`,
    });
    return {
      success: false,
      message: "error get contract",
      data: [],
    };
  }
};
const ControllerContract = {
  submitContract,
  removeContract,
  endContract,
  getContract,
  removeEmployee,
  analysisContract,
  getServiceParamsContract,
  getContractForDashBoard,
};

module.exports = ControllerContract;
