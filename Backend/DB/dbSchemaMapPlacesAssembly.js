const mongoose = require("mongoose");

const Schema = mongoose.Schema;

const MapPlacesAssembly = new Schema({
  idPlace: String,
  useful:{
    type:Boolean,
    default:false,    
    
  },
  author:{
    type:String,
    default:`admin`
  },
  namePlace:String,
  addressPlace:{
    type:String,
    default:'адрес не назначен'
  },
  description:{
    type:String,
    default:`нет описания/комментариев`
  },
  data: [
    {
      useful:{
        type:Boolean,
        default:false,       
      },
      id: String,
      crawlTransform:Boolean,
      isDragging:Boolean,
      colors:{
        fillApron:String,
        fillBase:String,
        fillCarrier:String,
        fillGearBox:String,
        fillHeadstock:String,
        fillTailstock:String
      },
      service:{
        x:Number,
        y:Number,
        width:Number,
        height:Number,
        rotation:Number,
        scaleX:Number,
        scaleY:Number
      }
    },
  ],
});

module.exports = MapPlacesAssembly