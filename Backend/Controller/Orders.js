const schema = require(`../DB/dbSchema`)
const DB_CONFIG = require('../DB/idMongoDB')
const mongoose = require('mongoose')
mongoose.connect(DB_CONFIG.URL_DB)
const db = mongoose.model(`datas`, schema)
const moment = require('moment')

const getNameOrNumber = require('./../config/function/getNameOrNumber')

const ControllerHistoryOrder = require('./HistoriOrders')
const Logger = require('../Logs/Logger')

const allOrderPerformer = (data = {}, id) => {
	let arrOrder = []
	for (const id in data) {
		let dataGroup = data[id]
		for (const key in dataGroup) {
			arrOrder.push(dataGroup[key])
		}
	}
	let result = createOrderToEmail(arrOrder).filter(
		(element) => element.performer.id == id
	)
	return !result.length == 0 ? result[0].data : []
	//return createOrderToEmail(arrOrder).filter(element=>element.performer.id==id)[0].data
}
const createOrderToEmail = (data = []) => {
	let outData = []
	data.forEach((element) => {
		let outElement = new Object()
		outElement.performer = element.performer
		outElement.data = []
		let order = {
			order: getNameOrNumber(element.order).name,
			amount: element.amount,
			date: element.date,
			src: element.src,
			urgent: element.urgent,
			units: element.units,
			id: element.id, //16 07 2023 добавил еще ID
		}
		outElement.data.push(order)
		outData.push(outElement)
	})

	//промежуточный результат в outData
	let finishedResult = []
	outData.forEach((elementOrder) => {
		let tempOrder = {
			performer: elementOrder.performer,
			data: elementOrder.data,
		}

		if (finishedResult.length != 0) {
			let repeatPerformer = finishedResult.some((element) => {
				return element.performer.id == elementOrder.performer.id
			}) //проверяем есть ли в финишном массиве тото же самый исполнитель

			if (repeatPerformer) {
				finishedResult.forEach((orderFinished) => {
					if (orderFinished.performer.id == elementOrder.performer.id) {
						orderFinished.data.push(elementOrder.data[0])
					}
				})
			} else {
				finishedResult.push(tempOrder)
			}
		} else {
			finishedResult.push(tempOrder)
		}
	})
	return finishedResult
}

//======DB======//
const getOrders = async () => {
	let dataOrders = await db.findById(DB_CONFIG.idDB)
	let res = []
	let data = JSON.parse(JSON.stringify(dataOrders.order))
	for (const key in data) {
		let idGroup = key
		order = data[key]
		for (const id in order) {
			order[id][`idGroup`] = idGroup
			res.push(order[id])
		}
	}

	return res
}

const setUrgentOrder = async (idOrder, idGroup) => {
	let res = false
	try {
		let data = await db.findOneAndUpdate(
			{},
			{ [`order.${idGroup}.${idOrder}.urgent`]: true }
		)
		const dataCurrentOrder = await db.findOne({}, [
			`order.${idGroup}.${idOrder}`,
		])
		data.save()

		const ControllerPerformers = require('./Performer')
		const dataPerformer = await ControllerPerformers.getPerformerFromId(
			dataCurrentOrder.order[idGroup][idOrder].performer.id
		)
		if (dataPerformer.keyTable) {
			const ControllerGoogleSheet = require('./GoogleSheets/GoogleSheets')
			const updateStatusOrder = await ControllerGoogleSheet.setUrgentOrder(
				dataPerformer.keyTable,
				idOrder
			)
		}
		res = true
	} catch (error) {
		throw error
	}
	return res
}
const disableUrgentOrder = async (idOrder, idGroup) => {
	try {
		let data = await db.findOneAndUpdate(
			{},
			{ [`order.${idGroup}.${idOrder}.urgent`]: false }
		)
		const dataCurrentOrder = await db.findOne({}, [
			`order.${idGroup}.${idOrder}`,
		])
		data.save()

		const ControllerPerformers = require('./Performer')
		const dataPerformer = await ControllerPerformers.getPerformerFromId(
			dataCurrentOrder.order[idGroup][idOrder].performer.id
		)

		if (dataPerformer.keyTable) {
			const ControllerGoogleSheet = require('./GoogleSheets/GoogleSheets')
			const updateStatusOrder = await ControllerGoogleSheet.disabledUrgentOrder(
				dataPerformer.keyTable,
				idOrder
			)
			return true
		}
		return true
	} catch (error) {
		Logger.generalError.log({
			level: 'error',
			message: `error disable urgent order, data order id order= ${idOrder}, idGroup = ${idGroup},error = ${error}`,
		})
	}
}

const closePathOrder = async (idOrder, idGroup, amount, order) => {
	let res = false
	try {
		const dateEnd = moment().format('L')
		const deltaTime = moment(dateEnd, 'MM/DD/YYYY').diff(
			new Date(order.date),
			`days`
		)

		await ControllerHistoryOrder.addHistoryOrder({
			...order,
			deltaTime,
			dateEnd,
		})
		let data = await db.findOneAndUpdate(
			{},
			{ [`order.${idGroup}.${idOrder}.amount`]: amount }
		)
		let dataOrder = JSON.parse(JSON.stringify(data.order[idGroup][idOrder]))
		const ControllerPerformer = require('./Performer')
		const dataPerformer = await ControllerPerformer.getPerformerFromId(
			dataOrder.performer.id
		)

		if (dataPerformer.keyTable) {
			const ControllerGoogleSheet = require('./GoogleSheets/GoogleSheets')
			ControllerGoogleSheet.removeOrder(dataPerformer.keyTable, idOrder, amount)
		}
		data.save()
		res = true
	} catch (error) {
		throw error
	}
	return res
}

const closeOrder = async (idOrder, idGroup) => {
	let res = false
	let closeOrderData = await db.findOne({}, [`order.${idGroup}.${idOrder}`])

	let closeOrder = JSON.parse(
		JSON.stringify(closeOrderData.order[idGroup][idOrder])
	)
	let now = moment().format(`L`)
	let deltaTime =
		moment(now, 'MM/DD/YYYY').diff(new Date(closeOrder.date), `days`) || 0

	//! надо тестировать delta time -
	console.log('🚀 ~ closeOrder ~ deltaTime:', deltaTime)

	closeOrder.deltaTime = deltaTime
	closeOrder.dateEnd = now

	await ControllerHistoryOrder.addHistoryOrder(closeOrder)
	const ControllerPerformer = require('./Performer')
	const dataPerformer = await ControllerPerformer.getPerformerFromId(
		closeOrder.performer.id
	)
	if (dataPerformer.keyTable) {
		const ControllerGoogleSheet = require('./GoogleSheets/GoogleSheets')
		ControllerGoogleSheet.removeOrder(dataPerformer.keyTable, idOrder)
	}

	try {
		let close = await db.findOneAndUpdate(
			{},
			{ $unset: { [`order.${idGroup}.${idOrder}`]: 1 } }
		)
		if (Object.keys(close.order[idGroup]).length == 1) {
			// если в обьекте был последний элемент
			await db.findOneAndUpdate({}, { $unset: { [`order.${idGroup}`]: 1 } })
		}

		close.save()
		res = true
	} catch (error) {
		console.log(error)
		throw error
	}
	return res
}
const addNewOrders = async (arrOrders = [], idGroup) => {
	let res = false
	try {
		let outData = new Object()
		arrOrders.forEach((currentOrder) => {
			outData[currentOrder.id] = currentOrder
		})

		let newOrders = await db.findOneAndUpdate(
			{},
			{ [`order.${idGroup}`]: outData }
		)
		newOrders.save()
		res = true
	} catch (error) {
		throw error
	}
	return res
}

const getOrderCurrentPerformer = async (IDPerformer) => {
	let res = {
		error: true,
		data: ``,
	}
	try {
		let data = await db.findOne({}, [`order`])
		//console.log(data);
		res.data = allOrderPerformer(
			JSON.parse(JSON.stringify(data.order)),
			IDPerformer
		)
		//если за исполнителем не значится закрепленых заказов error :true
		res.error = !res.data.length == 0 ? false : true
	} catch (error) {
		throw error
	}
	return res
}

/**
 *данная функция принимает наименование детали  и возвращает массив заказаов с таким же именем
 * в массиве также содержится данные о том у кого деталь сейчас заказана с теми данным актулаьными на момент заказа
 * если детали в заказе нет вернется пустой массив
 *
 *
 *
 **/
const getOrdersByName = async (nameDetail) => {
	try {
		let data = []
		const dataOrders = await db.findById(DB_CONFIG.idDB, { order: 1 })

		for (const id in dataOrders.order) {
			if (Object.hasOwnProperty.call(dataOrders.order, id)) {
				const groupOrder = dataOrders.order[id]

				for (const key in groupOrder) {
					if (Object.hasOwnProperty.call(groupOrder, key)) {
						const order = groupOrder[key]

						if (order.order === nameDetail) {
							data.push(order)
						}
					}
				}
			}
		}

		return {
			success: true,
			data,
		}
	} catch (error) {
		Logger.generalError.log({
			level: 'error',
			message: `error get order by name, name detail :${nameDetail},error  : ${error}`,
		})
		return {
			success: false,
		}
	}
}

const mockDataStatusOrder = {
	lzbbx4pp: 'Готов',
	lzbbx5x8: 'В работе',
	lzwtw8b5: 'Проблемы',
	lzwuad92: 'Готов',
	m02h6z34: 'Проблемы',
	m02hft2y: 'Готов',
	m02lvmcg: 'Проблемы',
}
/**
 *
 * @param {{idORder:status}} dataTrackingStatusOrders
 * @returns promise void
 */
const updateTrackingStatusOrders = async (dataTrackingStatusOrders) => {
	let { order } = await db.findById(DB_CONFIG.idDB)
	for (const keyGroup in order) {
		let orderGroup = order[keyGroup]

		for (const key in orderGroup) {
			let _order = orderGroup[key]

			if (dataTrackingStatusOrders.hasOwnProperty(_order.id)) {
				_order.trackingStatus = dataTrackingStatusOrders[_order.id]
			}
			else{
				_order.trackingStatus =""
			}
		}
	}


	const updateDBOrder = await db.findOneAndUpdate({}, { ['order']: order })
	await updateDBOrder.save()
	console.log(`update tracking status completed`)
}


/**
 * 
 * @param {string} IDPerformer 
 */
const resetTrackingStatusOrderFromPerformer = async(IDPerformer)=>{
	let { order } = await db.findById(DB_CONFIG.idDB)
	for (const keyGroup in order) {
		let orderGroup = order[keyGroup]

		for (const key in orderGroup) {
			let _order = orderGroup[key]

			if (_order.performer.id ===IDPerformer) {
				_order.trackingStatus =""
			}
			
		}
	}


	const updateDBOrder = await db.findOneAndUpdate({}, { ['order']: order })
	await updateDBOrder.save()
}

const ControllerOrders = {
	getOrders,
	setUrgentOrder,
	closePathOrder,
	closeOrder,
	addNewOrders,
	getOrderCurrentPerformer,
	getOrdersByName,
	disableUrgentOrder,
	updateTrackingStatusOrders,
	resetTrackingStatusOrderFromPerformer
}

module.exports = ControllerOrders
