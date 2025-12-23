const mongoose = require('mongoose')

const Schema = mongoose.Schema

const statusOrderFromGoogleSheetSchema = new Schema({
	data: {
		type: Schema.Types.Mixed,
		required:false,
		default:{}
	},
	checksum: {
		type: String,
	},
	ID:{
		type:String,
		default:"SOLITARY",
		required:true
	}
})

module.exports = statusOrderFromGoogleSheetSchema
