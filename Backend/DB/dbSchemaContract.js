const mongoose = require("mongoose");



const Schema = mongoose.Schema;

const contract = new Schema({
  idMessageInTelegram :{
    type:String,
    required:false
  },
  idCurrentMachine: String,
  alertHotDate: {
    type: Boolean,
    default: false,
  },
  idContract: String,
  data: {
    buyerInfo: [
      {
        placeholder: String,
        name: String,
        value: {
          type: String,
          default: "",
          required: false,
        },
      },
    ],
    executorInfo: [
      {
        placeholder: String,
        name: String,
        value: {
          type: String,
          default: "",
          required: false,
        },
      },
    ],
    document: {
      type: [String],
      required: false,
    },
    payment: {
      selectType: String,
      value: {
        type: Number,
        required: false,
        default: 0,
      },
    },
    service: [
      {
        name: String,
        placeholder: String,
        value: {
          type: String,
          required: false,
          default: 0,
        },
      },
    ],
    sparePath: [
      {
        description: String,
        amount: Number,
        performer: {
          type: String,
          required: false,
          default: `l5s6ey1e`,
        },
      },
    ],
    startWorkInBuyer: {
      on: Boolean,
      name: String,
      payment: {
        price: {
          type: Number,
          required: false,
        },
        selectType: {
          type: String,
          required: false,
        },
      },
    },
    technicalSpecification: {
      colorsMachine: [{ color: String, description: String, hexColor: String, typeUnit: String }],
      params:[{description:String,value:String}]
    },
    dateContract: [{ placeholder: String, typeDate: String, value: Date }],
    performingStaff :[String]
  },
  
});
module.exports = contract;
