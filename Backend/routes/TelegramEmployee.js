const botEmployee = require("./../config/telegramBotEmployee");
const Logger = require("../Logs/Logger");
const fs = require("fs");
module.exports = function (app) {
  app.get(`/botemployee`, (req, res) => {
    //сообщения в чат от телеграм бота
  });
};

botEmployee.setMyCommands([
  { command: `/info`, description: `Информация о боте` },
  { command: `/getprices`, description: `Запросить цену на деталь...` },
]);

const startBotEmployee = () => {
  botEmployee.addListener("message", async (msg) => {
    Logger.botInfo.log({
      level: "info",
      message: `name : ${msg.from.first_name} last_name ${msg.from.last_name} id : ${msg.from.id}`,
    });
    console.log(msg.chat.id);

    switch (msg.text) {
      case "/start":
        botEmployee.sendMessage(msg.chat.id,'добрый день ) /n для запроса цены на деталь нажмите кнопку меню слева и выберите соответсвующий пункт меню')
        botEmployee.off("callback_query");
        break
      case "/info":
        botEmployee.sendMessage(
          msg.chat.id,
          "Добого времени суток - данный бот и собствено чат будет помогать в оповещении сотрудников о информации и изменениях в компании"
        );
        botEmployee.off("message");
        break;
      case "/getprices":
        let idMsg = msg.chat.id;
        botEmployee.off("callback_query");
        botEmployee.sendMessage(
          idMsg,
          `Напишите номер детали 
             <b>( данный функцилнла пока работает в БЕТА режиме)</b>
             <b>( в ответе будет цена и чертеж)</b>`,
          { parse_mode: `HTML` }
        );
        botEmployee.addListener("message", async (res) => {
          botEmployee.off("message");
          let nameDetail = res.text;
          if (nameDetail.length < 3) botEmployee.sendMessage(idMsg, `Слишком короткое имя детали`);
          //надо ли завершать диалог ...
          const ControllerPrice = require("./../Controller/Prices");

          const resultSearchPrice = await ControllerPrice.searchPrices({ nameDetail });
          if (resultSearchPrice.length == 0) {
            await botEmployee.sendMessage(idMsg, `запрос на обработан- не могу найти такой номер чертежа`);
            return;
          }
          await botEmployee.sendMessage(idMsg, `ща...`);
          const createPriceMessage = require("./../config/function/CreatePriceMessage");
          
          const stream =
            resultSearchPrice[0].src &&
            fs.createReadStream(`./${resultSearchPrice[0].src.replace("static", "Public")}`);
          const sendFile = stream && (await botEmployee.sendPhoto(idMsg, stream));

          await botEmployee.sendMessage(idMsg, createPriceMessage(resultSearchPrice));
          sendFile &&
            setTimeout(() => {
              botEmployee.deleteMessage(idMsg, sendFile.message_id);
            }, 10000);
        });
        break;
    }
    startBotEmployee();
  });
};
startBotEmployee();
