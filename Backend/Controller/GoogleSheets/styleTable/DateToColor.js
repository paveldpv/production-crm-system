const dateToColor =async (date=``)=>{//02/2023
   
   const replaceZero= date.replaceAll(`0`,'3'); 
   const initialValue = date.split('/')[0][0]%2===0 ?10:0
   
   const KColor = replaceZero.split('').filter(el=>Number(el)).reduce((acum,currentElement,index)=>acum+Number(currentElement),initialValue)
   console.log(date);
   console.log(KColor);
   const red= KColor%2!==0 ? 0.5+KColor/100 : 0.5-KColor/100
   const blue = KColor%2===0 ? 0.5+KColor/100: 0.5-KColor/100
   const green = KColor%2!==0 ? 0.5+KColor/100 : 0.5-KColor/100
   const alpha = KColor%2!==0 ? 0.3 : 0.6
   return {
     red,blue,green,alpha
   }
   
   // color: { red: 0.262, blue: 0.02, green: 0.262, alpha: 1 },
}
module.exports = dateToColor