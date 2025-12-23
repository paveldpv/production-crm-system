const ControllerJobTitle = require('./../Controller/JobTitle')



module.exports = function(app){
   app.post(`/jobtitle/submitjobtitle`,async(req,res)=>{
      const data = req.body
      const result = await ControllerJobTitle.submitJobTitle(data.submitJobTitle)      
      if(result)res.send(`ok`)
      res.status(500)
   })
   app.post(`/jobtitle/deleteJobTitle`,async(req,res)=>{
      const idRemove = req.body.id
      const result = await ControllerJobTitle.deleteJobTitle(idRemove)
      if(result)res.send(result)
      res.status(500)
   })
   app.post(`/jobtitle/getall`,async(req,res)=>{
      const result  = await ControllerJobTitle.getAllJobTitle()
      if(result)res.send(result)
      res.status(500)
      
   })
}