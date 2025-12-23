const mongoose = require("mongoose");
const Schema = mongoose.Schema;

const historyContract = new Schema({
  id:String,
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
      amount: String,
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
    params: [{ description: String, value: String }],
  },
  dateContract: [{ placeholder: String, typeDate: String, value: Date }],
  employees: [
    {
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
      allowNotify: {
        type: Boolean,
        default: false,
      },
    },
  ],
});

module.exports = historyContract;
