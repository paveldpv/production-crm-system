const ControllerReportCard =require('../Controller/ReportCard')

module.exports = function(app){
   app.post('/reporttable/update',async(req,res)=>{
      const {currentDate,dataMonth}=req.body
      const result = await ControllerReportCard.updateReportCard({currentDate,dataMonth})      
      if(result)res.send(result)
      res.status(500)

   }),
   app.post('/reporttable/getbydate',async(req,res)=>{      
      const result = await ControllerReportCard.getReportCardByDate(req.body)      
      if(result.success)res.send(result.dataReportCard)
      res.status(500)
   })
}