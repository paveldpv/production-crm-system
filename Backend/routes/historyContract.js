const ControllerHistoryContract = require('./../Controller/HistoryContract')

module.exports = function(app){
  
   app.post('/historycontract/gethistory',async(req,res)=>{
      const params = req.body.hasOwnProperty('startScope')?req.body:undefined      
      const result =await ControllerHistoryContract.getHistoryContract(params)     
      if(result.success)res.send(result)
      res.status(500)
   })

   app.post('/historycontract/gethistory/getfullinformation',async(req,res)=>{
      const result = await ControllerHistoryContract.getFullInformation(req.body.idContract)
      if(result.success)res.send(result.data)
      res.status(500)
   })
   app.post('/historycontract/remove',async(req,res)=>{      
      const result =await ControllerHistoryContract.removeHistoryContract(req.body.id)      
      if(result)res.send(result)
      res.status(500)
   })
}