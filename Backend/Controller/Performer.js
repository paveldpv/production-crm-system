const schema = require(`../DB/dbSchema`)
const DB_CONFIG = require('../DB/idMongoDB')
const mongoose = require('mongoose')
mongoose.connect(DB_CONFIG.URL_DB)
const db = mongoose.model(`datas`, schema)
const Logger = require('./../Logs/Logger')

const ControllerPerformersWithTrackOrders = require('./PerformersWithTrackOrders')
const ControllerOrders = require('./Orders')


const getPerformers = async (params = {}) => {
	let res = []
	let data = await db.findById(DB_CONFIG.idDB)
	let performers = JSON.parse(JSON.stringify(data.performers))
	for (const key in performers) {
		res.push(performers[key])
	}

	switch (true) {
		case params.hasOwnProperty(`price`):
			return res.filter((perf) => perf.price === true)
		case params.hasOwnProperty(`id`):
			return res.filter((perf) => perf.id === id)
		default:
			return res
	}
}

const addNewPerformers = async (id, performer) => {
  
  
	// keyTable: 'CREATE_NEW_TABLE',
	// trackOrders: true

	let res = false
	try {
		if (performer.keyTable !== 'CREATE_NEW_TABLE') {
			let data = await db.findOneAndUpdate(
				{},
				{ [`performers.${id}`]: performer }
			)
			data.save()
			res = true
		} else if(!performer.trackOrders) {
      console.log(`add table without track orders`);      
			const ControllerGoogleSheets = require('./GoogleSheets/GoogleSheets')
			const newDoc = await ControllerGoogleSheets.createNewDoc(performer.name)
			if (!newDoc.success) {
				Logger.errorGoogleSheet.log({
					level: `error`,
					message: `error create new document for ${performer.name}`,
				})
				//логировать ошибку создания новой документа
			} else {
				const newSheet = await ControllerGoogleSheets.createNewSheet(
					newDoc.idNewDoc
				) //стааницы создаются и в них добовляются шапки удаляется начальная страница
				const updatePerformer = {
					...performer,
					keyTable: newDoc.idNewDoc,
				}
				const data = await db.findOneAndUpdate(
					{},
					{ [`performers.${id}`]: updatePerformer }
				)
				await data.save()

				const ControllerOrders = require('./Orders')
				const currentOrdersForPerformer =
					await ControllerOrders.getOrderCurrentPerformer(id)

				if (currentOrdersForPerformer.data.length === 0) {
					res = true
				} else {
					await ControllerGoogleSheets.addOrders(
						newDoc.idNewDoc,
						currentOrdersForPerformer.data
					)
					res = true
				}
			}
		}
    else{
      console.log(`TRACK_ORDERS_FROM_PERFORMER ${performer.name}`);      
      const ControllerGoogleSheets = require('./GoogleSheets/GoogleSheets')
      const newDoc = await ControllerGoogleSheets.createNewDocWithTrackOrder(performer.name)
      if(!newDoc.success){
        Logger.errorGoogleSheet.log({
          message:'error create new doc with track orders',level:'error'
        })
      }
      const newSheet = await ControllerGoogleSheets.createNewSheetWithTrackOrder(newDoc.idNewDoc)

      const updatePerformer = {
        ...performer,
        keyTable: newDoc.idNewDoc,
      }
      const data = await db.findOneAndUpdate(
        {},
        { [`performers.${id}`]: updatePerformer }
      )
      await data.save()
      const ControllerPerformerWithTrackOrders = require('./PerformersWithTrackOrders')
      await ControllerPerformerWithTrackOrders.addPerformerForTrackOrders(performer.id,newDoc.idNewDoc,newSheet.sheetId)

      const ControllerOrders = require('./Orders')
      const currentOrdersFromPerformer =await ControllerOrders.getOrderCurrentPerformer(id)

      if(currentOrdersFromPerformer.data.length===0){
        res = true
      }else{
        const {data}=currentOrdersFromPerformer
        await ControllerGoogleSheets.addOrdersWithTrackOrder(newDoc.idNewDoc,data)
        res=true
      }
      
      


    }

		//если отслеживать нужно заказы
		//! тут писать будем
		// требуеться рефакторинг
	} catch (error) {
		Logger.generalError.log({
			level: `error`,
			message: `error add new/update performer idPerformer : ${id},error :${error}`,
		})
	}
	return res
}

const deletePerformers = async (id) => {
	let res = false
	try {
		let candidateToRemove = await db.findOne({}, [`performers.${id}`]) // получеам исполнитля что бы доавить его в список удаленых
		await db.updateOne({ [`removePerformers`]: candidateToRemove.performers })

		let data = await db.findOneAndUpdate(
			{},
			{ $unset: { [`performers.${id}`]: 1 } }
		) //удаляемс исполнителя
		if (candidateToRemove.performers[id].keyTable) {
			const ControllerGoogleSheet = require('./GoogleSheets/GoogleSheets')
			const removeGoogleSheet = await ControllerGoogleSheet.removeDoc(
				candidateToRemove.performers[id].keyTable
			)
			console.log(removeGoogleSheet)
		}

		const checkPerformerForOrdersTracking = await ControllerPerformersWithTrackOrders.checkPerformerForOrderTracking(id)
		
		if(checkPerformerForOrdersTracking){
			await ControllerPerformersWithTrackOrders.deletedPerformerFromBunchOfTrackOrders(id)
			await ControllerOrders.resetTrackingStatusOrderFromPerformer(id)
			
		}

		data.save()
		res = true
	} catch (error) {
		throw error
	}
	return res
}
const getActualEmail = async (id) => {
	let data = await db.findOne({}, [`performers.${id}`])
	return data.performers[id].email
}
const getPerformerFromId = async (idPerformer) => {
	let performers = await getPerformers()
	return performers.filter((performer) => performer.id == idPerformer)[0]
}

const deleteTableForPerformer = async (id, keyTable) => {
	try {
		const ControllerGoogleSheets = require('./GoogleSheets/GoogleSheets')
		const deleteTable = await ControllerGoogleSheets.removeDoc(keyTable)
		if (deleteTable.success) {
			const updatePerformer = await db.findOneAndUpdate(
				{},
				{ [`performers.${id}.keyTable`]: false ,[`performers.${id}.trackOrders`]:false}
			)
			const checkPerformerForOrdersTracking =await ControllerPerformersWithTrackOrders.checkPerformerForOrderTracking(id) 

			

			if(checkPerformerForOrdersTracking){
				await ControllerPerformersWithTrackOrders.deletedPerformerFromBunchOfTrackOrders(id)
				await ControllerOrders.resetTrackingStatusOrderFromPerformer(id)
			}
		

			return { successDeleteTable: true, message: 'таблица успешно удалена' }
		} else {
			return { successDeleteTable: false, message: 'ошибка удаление таблицы' }
		}
	} catch (error) {		
		Logger.generalError.log({
			level: 'error',
			message: `error remove table ,id performer "${id} , key Table : ${keyTable}`,
		})
		return { error: 'ERROR' }
	}
}
const ControllerPerformers = {
	deletePerformers,
	addNewPerformers,
	getPerformers,
	getActualEmail,
	getPerformerFromId,
	deleteTableForPerformer,
}
module.exports = ControllerPerformers
