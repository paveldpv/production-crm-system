
const getValidPrice = (price=` `)=>{
  
   let valid = /[\-\[\]\/\\\{\}\(\)\*\+\?\.\,\^\$\|]/.test(price)
   if(valid && typeof price!='number'){
      return Math.round(parseFloat(price.replace(/[\-\[\]\/\\\{\}\(\)\*\+\?\.\,\^\$\|]/g,``)))
   }
   else{
     return +Math.round(parseFloat(price)).toFixed(2)
   }

}
module.exports = getValidPrice