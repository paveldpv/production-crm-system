const ControllerDelivery = require('./../Controller/Delivery')

module.exports =  function(app){
   app.post('/getgooods',async(req,res)=>{
      console.log(req.body);
      let params = req.body.params
      let carrier = req.body.carrier
            
      switch (carrier) {
         case "DHL":
            res.send(await ControllerDelivery.getDeliveryDHL(params))
            break;
      
         default:
            break;
      }
   })
}