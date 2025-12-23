const mongoose = require("mongoose");

const Schema = mongoose.Schema;

const employeeSchema = new Schema({
  id: String,
  name: String,
  surname: String,
  lastName: {
    type: String,
    default: `не указано`,
    required: false,
  },
  phone: String,
  email: {
    type: String,
    default: `не указано`,
    required: false,
  },
  IDTelegram: {
    type: Number,
    required: false,
  },
  jobTitle: String,
  birthday: {
    type: Date,
    required: false,
  },
  allowNotify:{
    type:Boolean,    
    default:false
  }
});

module.exports = employeeSchema;
