const loginDeliveryDHL = require('./../config/loginDeliveyDHL')
const axios = require(`axios`)

const getDeliveryDHL =async(params)=>{
   console.log(`work DHL`);
   let resCarrier = await  axios.post('https://api.dellin.ru/v3/auth/login',loginDeliveryDHL)   
   let sessionID = resCarrier.data.data.sessionID
   let orders ={
      appkey:loginDeliveryDHL.appkey,
      sessionID
   }
   let carrierOrders = await  axios.post(`https://api.dellin.ru/v3/orders`,orders)
   
   return carrierOrders.data.orders.filter(order=>order.state!='finished')
}


const ControllerDelivery={
   getDeliveryDHL
}

module.exports = ControllerDelivery