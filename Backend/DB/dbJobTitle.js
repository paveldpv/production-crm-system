const mongoose = require('mongoose');


const Schema =mongoose.Schema

const jobTitleSchema = new Schema ({
   id:String,
   name:String,
   description:{
      type:String,
      default:'отсутвуют',
      required: false,
   },
   icon:{
      type:String,
      default:`settings`
   }

})

module.exports =  jobTitleSchema