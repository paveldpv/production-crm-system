const botEmployee = require("./../../config/telegramBotEmployee");
const Logger = require("./../../Logs/Logger");

const employeeNotificationInTelegram = async (IdTelegramEmployees = [], message = "=)") => {
  IdTelegramEmployees.map((id) =>
    botEmployee
      .sendMessage(id, `вы назначены для сборки станка ${message}`)
      .then(
        Logger.generalInfo.log({
          level: "info",
          message: `отправлено сообщение о назаначении сотрудника для выполнения котракта  ID сотрудника ${id}  `,
        })
      )
      .catch((err) =>
        Logger.botError.log({ level: `error`, message: `сотрудник с ID ${id} не вошел в чат с ботом err ${err}` })
      )
  );
};
module.exports = employeeNotificationInTelegram;
