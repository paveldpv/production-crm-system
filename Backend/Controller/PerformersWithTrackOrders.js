const DB_CONFIG = require('../DB/idMongoDB')
const performerWithTrackOrderSchema = require('./../DB/dbSchemaPerformersWithTrackOrders')
const mongoose = require('mongoose')

mongoose.connect(DB_CONFIG.URL_DB)

const DBperformerWithTrackOrder = mongoose.model(
	'performerWithTrackOrder',
	performerWithTrackOrderSchema
)

const addPerformerForTrackOrders = async (
	idPerformer,
	keyGoogleSheet,
	idSheet
) => {
	const newPerformerForTrackOrders = new DBperformerWithTrackOrder({
		idPerformer,
		keyGoogleSheet,
		idSheet,
	})
	await newPerformerForTrackOrders.save()
}

const deletedPerformerFromBunchOfTrackOrders = async (idPerformer) => {
	await DBperformerWithTrackOrder.findOneAndRemove({ idPerformer })
}

const updateDataOrder = async (idPerformer, dataOrder) => {
	await DBperformerWithTrackOrder.updateOne(
		{ idPerformer },
		{ $set: { dataOrder } }
	)
}

/**
 * 
 * @param {id performer} idPerformer 
 * @returns true = если исполнитель есть в списке отлеживаемых
 */
const checkPerformerForOrderTracking =async(idPerformer)=>{
	const dataPerformer =await DBperformerWithTrackOrder.find({idPerformer})
	return dataPerformer.length!=0
}


const getAllDataPerformerWithTrackOrder = async () => {
	return await DBperformerWithTrackOrder.find({})
}

const ControllerPerformerWithTrackOrders = {
	addPerformerForTrackOrders,
	deletedPerformerFromBunchOfTrackOrders,
	updateDataOrder,
	getAllDataPerformerWithTrackOrder,
	checkPerformerForOrderTracking
}

module.exports = ControllerPerformerWithTrackOrders
