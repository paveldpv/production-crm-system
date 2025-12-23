const mongoose = require("mongoose");

const Schema = mongoose.Schema;

const ReportCard = new Schema({
  currentDate: {
   month:String,
   year:String
  },
  dataMonth: [
    {
      dayWeek: String,
      dayNumber: String,
      isCurrentDay: Boolean,
      isActiveCell: Boolean,
      type: Schema.Types.Mixed 
    },
  ],
});

module.exports = ReportCard;
