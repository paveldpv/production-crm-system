 const configMachine=(width,height) =>{
   return({
      paramsBase :{
         width: width,
         height: height / 2,
         y: height / 2,
       },
       paramsCarrier : {
         width: width / 4,
         height: height / 4,
         x: width - width / 2 - width / 8,
         y: height / 3,
       },
       paramsGearBox :{
         width: width / 5,
         height: height / 3.5,
         y: height / 1.5 - height / 6,
       },
       paramsHeadstock : {
         width: width / 4,
         height: height / 1.5,
         y: -height / 6,
       },
       paramsApron : {
         width: width / 4,
         height: height / 3.5,
         x: width - width / 2 - width / 8,
         y: height / 1.5,
       },paramsTailstock : {
         width: width / 5,
         height: height / 1.8,
         x: width - width / 5,
         y: -height / 10,
       }
   })
}


 
 export default configMachine