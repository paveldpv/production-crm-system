const mongoose = require('mongoose');


const Schema =mongoose.Schema

const pricesSchema = new Schema({
   initialNameDetail:String,
   nameDetail:String,
   src:String,
   position:{
      numberInSpec:String,
      unit:{         
         machine:String,
         unit:String
      }||String
   },
   price:Number,
   priceVAT:{
      type:Number,
      default:0
   },
   priceCash:{
      type:Number,
      default:0
   },
   dateCreate:Date,
   performer:{
      date:String,
      email:String,
      id:String,
      idTelegram:String,
      keyWords:String,
      name:String,
      phone:String
   },
   
   id:String

})

module.exports =  pricesSchema