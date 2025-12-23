const createPriceMessage = (dataPrices = []) => {
   let msg = ``;
   if (dataPrices.length >= 5)
     return `по вашему запросу получен очень длниный списко деталей,отправка в Telegram не возможно - отрпавить на почту?`;
   else if (dataPrices.length === 0) return "запрос на обработан";
   dataPrices.forEach((price) => {
     msg += `деталь : ${price.nameDetail} 
      цена детали : ${price.price}
         сроки поставки : ${
           price.averageTime ? price.averageTime + `дн.` : `данные отсутвуют`
         }
         от исполнителя : ${price.performer.name}
         -${price.performer.phone}
         -${price.performer.email}
         __________________
         `;
   });
   return msg;
 };

 module.exports =createPriceMessage