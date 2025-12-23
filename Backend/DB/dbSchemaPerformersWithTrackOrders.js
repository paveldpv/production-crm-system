const mongoose = require('mongoose')

const Schema = mongoose.Schema

const PerformersWithTrackOrders = new Schema({
	idPerformer: {
		type: String,
		required: true,
	},
	keyGoogleSheet: {
		type: String,
		required: true,
	},
	idSheet: {
		type: String,
		required: true,
	},
	dataOrder:{
		type:[{
			idOrder:String,
			statusOrders:String
		}],
		required: true,
		default:[]
	}
})

module.exports = PerformersWithTrackOrders
