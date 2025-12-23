const HelperStyleGoogleSheet = require('./HelperStypeGoogleSheet/helperStyleGoogleSheet')

const { GoogleSpreadsheet } = require('google-spreadsheet')

const { JWT } = require('google-auth-library')
const Logger = require('./../../Logs/Logger')
const authToken = require('./auth/auth.json')
const styleTable = require('./styleTable/styleTable')

const configHeadersSheet = require('./dataSpreadsheet/configHeadersSheet')
const configHeaderSheetWithTrackOrders = require('./dataSpreadsheet/configHeadersSheetWithTrackOrders')

const serviceAccountAuth = new JWT({
	email: authToken.client_email,
	key: authToken.private_key,
	scopes: [
		'https://www.googleapis.com/auth/spreadsheets',
		'https://www.googleapis.com/auth/drive.file',
	],
})

const titleSheet = 'Текущие Заказы'

const titleCompletedOrder = 'Завершеные заказы'
const configHeadersCompletedOrder = [
	'Номер чертежа',
	'Количество',
	'Дата начала',
	'Дата окончания',
]

const createNewSheet = async (
	keyTable,
	headers = configHeadersSheet,
	title = titleSheet
) => {
	try {
		const doc = new GoogleSpreadsheet(keyTable, serviceAccountAuth)

		const newSheet = await doc.addSheet({
			title: title,
			headerValues: headers,
		})

		const sheet = doc.sheetsByTitle[title]

		await sheet.updateProperties({
			tabColor: { red: 0.1, blue: 0.5, green: 0.9, alpha: 0.7 },
		})

		await sheet.updateDimensionProperties('COLUMNS', { pixelSize: 250 })

		await sheet.updateDimensionProperties('ROWS', { pixelSize: 30 })

		await sheet.loadCells()

		for (let i = 0; i < headers.length; i++) {
			const currentCell = sheet.getCell(0, i)

			currentCell.textFormat = {
				bold: true,
				fontSize: 14,
				fontFamily: 'Roboto',
				foregroundColor: { red: 0.262, blue: 0.262, green: 0.262, alpha: 1 },
			}
			currentCell.backgroundColor = styleTable.colorHeaders
			currentCell.horizontalAlignment = 'CENTER'
			currentCell.borders = styleTable.borders
		}
		await sheet.resize({
			rowCount: 2,
			columnCount: headers.length,
			frozenRowCount: 1,
		})

		const deleteFirstSheet = doc.sheetsByTitle['Sheet1']

		if (deleteFirstSheet) deleteFirstSheet.delete()
		await sheet.saveUpdatedCells()

		return {
			success: true,
		}
	} catch (error) {
		Logger.errorGoogleSheet.log({
			level: `error`,
			message: `error create new sheet - error : ${error}`,
		})

		return {
			success: false,
		}
	}
}

const createNewSheetWithTrackOrder = async (
	keyTable,
	headers = configHeaderSheetWithTrackOrders,
	title = titleSheet
) => {
	try {
		const doc = new GoogleSpreadsheet(keyTable, serviceAccountAuth)

		const newSheet = await doc.addSheet({
			title: title,
			headerValues: headers,
		})

		const sheet = doc.sheetsByTitle[title]

		await sheet.updateProperties({
			tabColor: { red: 0.1, blue: 0.5, green: 0.9, alpha: 0.7 },
		})

		await sheet.updateDimensionProperties('COLUMNS', { pixelSize: 250 })

		await sheet.updateDimensionProperties('ROWS', { pixelSize: 30 })

		await sheet.loadCells()

		for (let i = 0; i < headers.length; i++) {
			const currentCell = sheet.getCell(0, i)

			currentCell.textFormat = {
				bold: true,
				fontSize: 14,
				fontFamily: 'Roboto',
				foregroundColor: { red: 0.262, blue: 0.262, green: 0.262, alpha: 1 },
			}
			currentCell.backgroundColor = styleTable.colorHeaders
			currentCell.horizontalAlignment = 'CENTER'
			currentCell.borders = styleTable.borders
		}
		await sheet.resize({
			rowCount: 2,
			columnCount: headers.length,
			frozenRowCount: 1,
		})

		const deleteFirstSheet = doc.sheetsByTitle['Sheet1']

		if (deleteFirstSheet) deleteFirstSheet.delete()
		await sheet.saveUpdatedCells()
		const rangeFreezeCell = {
			startRowIndex: 0,
			endRowIndex: 1,
		}
		await HelperStyleGoogleSheet.freezeCell(
			keyTable,
			rangeFreezeCell,
			sheet.sheetId
		)

		return {
			success: true,
			sheetId: sheet.sheetId,
		}
	} catch (error) {
		Logger.errorGoogleSheet.log({
			level: `error`,
			message: `error create new sheet - error : ${error}`,
		})

		return {
			success: false,
		}
	}
}

const createNewDoc = async (nameDoc) => {
	try {
		const newDoc = await GoogleSpreadsheet.createNewSpreadsheetDocument(
			serviceAccountAuth,
			{ title: nameDoc }
		)

		await newDoc.setPublicAccessLevel('reader')
		return {
			success: true,
			idNewDoc: newDoc.spreadsheetId,
		}
	} catch (error) {
		Logger.errorGoogleSheet.log({
			level: 'error',
			message: `error - create new doc google sheet - error : ${error}`,
		})

		return {
			success: false,
		}
	}
}

const createNewDocWithTrackOrder = async (nameDoc) => {
	try {
		const newDoc = await GoogleSpreadsheet.createNewSpreadsheetDocument(
			serviceAccountAuth,
			{ title: nameDoc }
		)

		await newDoc.setPublicAccessLevel('writer')

		return {
			success: true,
			idNewDoc: newDoc.spreadsheetId,
		}
	} catch (error) {
		Logger.errorGoogleSheet.log({
			level: 'error',
			message: `error - create new doc google sheet - error : ${error}`,
		})

		return {
			success: false,
		}
	}
}

const addOrdersWithTrackOrder = async (
	keyGoogleSheet,
	dataOrders = [],
	headers = configHeadersSheet
) => {
	try {
		const formatGoogleSheetOrders = dataOrders.map((el, index) => {
			return {
				'Номер чертежа': el.order,
				Количество: el.amount,
				Дата: el.date,
				id: el.id,
				Статус: el.urgent ? 'СРОЧНО' : ' ',
				'В работе': '',
			}
		})

		const indexUrgentOrder = dataOrders.reduce(
			(acum, order, index) => (order.urgent ? [...acum, index] : [...acum]),
			[]
		)

		const doc = new GoogleSpreadsheet(keyGoogleSheet, serviceAccountAuth)

		await doc.loadInfo()
		const sheet = doc.sheetsByTitle[titleSheet]

		await sheet.updateDimensionProperties('ROWS', { pixelSize: 55 })

		const result = await sheet.addRows(formatGoogleSheetOrders)

		//formatting Google Sheet
		//#region
		await sheet.loadCells()
		const lastEntry = sheet.rowCount - formatGoogleSheetOrders.length

		const countRow = sheet.rowCount

		for (let i = 0; i < headers.length + 1; i++) {
			for (let j = lastEntry; j < countRow; j++) {
				const cell = sheet.getCell(j, i)

				cell.padding = { top: 5, bottom: 5, left: 5, right: 5 }
				cell.borders = styleTable.borders
				cell.horizontalAlignment = 'CENTER'

				if (indexUrgentOrder.some((el) => el + lastEntry === j)) {
					cell.textFormat = styleTable.formatTextUrgentOrder
					cell.backgroundColor = styleTable.colorUrgentOrder
				} else {
					cell.textFormat = styleTable.formatText
					if (j % 2 === 0) {
						cell.backgroundColor = { ...styleTable.colorHeaders, alpha: 0.01 }
					} else {
						cell.backgroundColor = {
							red: 0.51,
							blue: 0.51,
							green: 0.61,
							alpha: 0.91,
						}
					}
				}
			}
		}

		await sheet.saveUpdatedCells()

		//#endregion

		const sheetID = sheet.sheetId

		const amountRowWithDictionary = {
			startRowIndex: lastEntry,
			endRowIndex: lastEntry + dataOrders.length + 1,
		}

		await HelperStyleGoogleSheet.addDictionaryStatusOrder(
			keyGoogleSheet,
			amountRowWithDictionary,
			sheetID
		)
		await HelperStyleGoogleSheet.freezeCell(
			keyGoogleSheet,
			amountRowWithDictionary,
			sheetID
		)

		return {
			success: result ? true : false,
		}
	} catch (error) {
		Logger.errorGoogleSheet.log({
			level: 'error',
			message: `error for add Orders ,key Table  : ${keyGoogleSheet},error :${error}`,
		})
	}
}

const addOrders = async (
	keyGoogleSheet,
	dataOrders = [],
	headers = configHeadersSheet
) => {
	try {
		const formatGoogleSheetOrders = dataOrders.map((el, index) => {
			return {
				'Номер чертежа': el.order,
				Количество: el.amount,
				Дата: el.date,
				id: el.id,
				Статус: el.urgent ? 'СРОЧНО' : ' ',
			}
		})

		const indexUrgentOrder = dataOrders.reduce(
			(acum, order, index) => (order.urgent ? [...acum, index] : [...acum]),
			[]
		)

		const doc = new GoogleSpreadsheet(keyGoogleSheet, serviceAccountAuth)

		await doc.loadInfo()
		const sheet = doc.sheetsByTitle[titleSheet]

		await sheet.updateDimensionProperties('ROWS', { pixelSize: 55 })

		const result = await sheet.addRows(formatGoogleSheetOrders)

		//formatting Google Sheet
		//#region
		await sheet.loadCells()
		const lastEntry = sheet.rowCount - formatGoogleSheetOrders.length

		const countRow = sheet.rowCount

		for (let i = 0; i < headers.length; i++) {
			for (let j = lastEntry; j < countRow; j++) {
				const cell = sheet.getCell(j, i)

				cell.padding = { top: 5, bottom: 5, left: 5, right: 5 }
				cell.borders = styleTable.borders
				cell.horizontalAlignment = 'CENTER'

				if (indexUrgentOrder.some((el) => el + lastEntry === j)) {
					cell.textFormat = styleTable.formatTextUrgentOrder
					cell.backgroundColor = styleTable.colorUrgentOrder
				} else {
					cell.textFormat = styleTable.formatText
					if (j % 2 === 0) {
						cell.backgroundColor = { ...styleTable.colorHeaders, alpha: 0.01 }
					} else {
						cell.backgroundColor = {
							red: 0.51,
							blue: 0.51,
							green: 0.61,
							alpha: 0.91,
						}
					}
				}
			}
		}

		await sheet.saveUpdatedCells()

	

		return {
			success: result ? true : false,
		}
	} catch (error) {
		Logger.errorGoogleSheet.log({
			level: 'error',
			message: `error for add Orders ,key Table  : ${keyGoogleSheet},error :${error}`,
		})
	}
}

const removeDoc = async (keyTable) => {
	try {
		console.log(keyTable)
		const doc = new GoogleSpreadsheet(keyTable, serviceAccountAuth)

		await doc.delete()
		return { success: true }
	} catch (error) {
		Logger.errorGoogleSheet.log({
			level: 'error',
			message: `Error remove doc, key doc : ${keyTable},error : ${error}`,
		})

		return { success: false }
	}
}

const setUrgentOrder = async (keyTable, idOrder, currentSheet = titleSheet) => {
	try {
		const doc = new GoogleSpreadsheet(keyTable, serviceAccountAuth)

		if (!doc) {
			Logger.errorGoogleSheet.log({
				level: 'error',
				message: `error set urgent order, not found doc ,key doc :${keyTable}`,
			})

			return { success: false, message: 'not found doc' }
		}

		await doc.loadInfo()
		const sheet = doc.sheetsByTitle[currentSheet]

		if (!sheet) {
			Logger.errorGoogleSheet.log({
				level: 'error',
				message: `error set urgent order, not found sheet ,key doc :${keyTable}`,
			})

			return { success: false, message: 'not found sheet' }
		}

		const dataTable = await sheet.getRows()

		const indexUrgentID = dataTable.findIndex((row) => row.get('id') == idOrder)
		//formatting Google Table
		await sheet.loadCells({ startRowIndex: indexUrgentID })

		for (let i = 0; i < 5; i++) {
			let cell = sheet.getCell(indexUrgentID + 1, i)

			cell.backgroundColor = styleTable.colorUrgentOrder
			cell.textFormat = styleTable.formatTextUrgentOrder
			if (i == 4) {
				cell.value = 'СРОЧНО'
			}
		}
		await sheet.saveUpdatedCells()
		return {
			success: true,
			message: 'table update complete',
		}
	} catch (error) {
		Logger.errorGoogleSheet.log({
			level: 'error',
			message: `error set urgent order ,error :${error}`,
		})

		return {
			success: false,
			message: 'error',
		}
	}
}

const disabledUrgentOrder = async (
	keyTable,
	idOrder,
	currentSheet = titleSheet
) => {
	try {
		const doc = new GoogleSpreadsheet(keyTable, serviceAccountAuth)

		if (!doc) {
			Logger.errorGoogleSheet.log({
				level: 'error',
				message: `error set urgent order, not found doc ,key doc :${keyTable}`,
			})

			return { success: false, message: 'not found doc' }
		}

		await doc.loadInfo()
		const sheet = doc.sheetsByTitle[currentSheet]

		if (!sheet) {
			Logger.errorGoogleSheet.log({
				level: 'error',
				message: `error set urgent order, not found sheet ,key doc :${keyTable}`,
			})

			return { success: false, message: 'not found sheet' }
		}

		const dataTable = await sheet.getRows()

		const indexUrgentID = dataTable.findIndex((row) => row.get('id') == idOrder)

		//?в зависимости от четного или не четного индекса будет разный цвет фона

		await sheet.loadCells({ startRowIndex: indexUrgentID })

		if (indexUrgentID % 2 != 0) {
			for (let i = 0; i < 5; i++) {
				let cell = sheet.getCell(indexUrgentID + 1, i)

				cell.backgroundColor = styleTable.colorHeaders
				cell.textFormat = styleTable.formatText
				if (i == 4) {
					cell.value = ''
					cell.backgroundColor = styleTable.colorHeaders
				}
			}
			await sheet.saveUpdatedCells()
			return {
				success: true,
				message: 'table update complete',
			}
		} else {
			for (let i = 0; i < 5; i++) {
				let cell = sheet.getCell(indexUrgentID + 1, i)

				cell.backgroundColor = {
					red: 0.51,
					blue: 0.51,
					green: 0.61,
					alpha: 0.91,
				}
				cell.textFormat = styleTable.formatText
				if (i == 4) {
					cell.value = ''
				}
			}
			await sheet.saveUpdatedCells()
			return {
				success: true,
				message: 'table update complete',
			}
		}
	} catch (error) {
		Logger.errorGoogleSheet.log({
			level: 'error',
			message: `error set urgent order ,error :${error}`,
		})

		return {
			success: false,
			message: 'error',
		}
	}
}

const removeSheet = async (keyGoogleSheet) => {}

const removeOrder = async (keyGoogleSheet, idOrder, amount) => {
	try {
		const doc = new GoogleSpreadsheet(keyGoogleSheet, serviceAccountAuth)

		await doc.loadInfo()
		if (!doc) {
			Logger.errorGoogleSheet.log({
				level: 'error',
				message: `error remove order,document not found ,key Table :${keyGoogleSheet}`,
			})

			return {
				success: false,
				message: `error remove order,document not found ,key Table :${keyGoogleSheet}`,
			}
		}
		let sheet = doc.sheetsByTitle[titleSheet]

		if (!sheet) {
			Logger.errorGoogleSheet.log({
				level: 'error',
				message: `error remove order,sheet not found ,key Table :${keyGoogleSheet}`,
			})

			return {
				success: false,
				message: `error remove order,sheet not found ,key Table :${keyGoogleSheet}`,
			}
		}
		const dataTable = await sheet.getRows()

		const indexRemoveOrder = dataTable.findIndex(
			(data) => data.get('id') === idOrder
		)
		if (indexRemoveOrder == -1) {
			Logger.errorGoogleSheet.log({
				level: 'error',
				message: `error remove order,order not found ID order :${idOrder},key table :${keyGoogleSheet}`,
			})

			return {
				success: true,
				message: `error remove order,order not found ID order :${idOrder},key table :${keyGoogleSheet}`,
			}
		}
		if (!amount) {
			//await dataTable[indexRemoveOrder].delete();
			await dataTable[indexRemoveOrder].delete()
			await sheet.resize({
				rowCount: dataTable.length,
				columnCount: configHeadersSheet.length,
			})
		} else {
			await sheet.loadCells()
			let cell = sheet.getCell(indexRemoveOrder + 1, 1)

			cell.value = amount
			await sheet.saveUpdatedCells()
		}

		return {
			success: true,
			message: `remove order for id: ${idOrder} - SUCCESS`,
		}
	} catch (error) {
		Logger.errorGoogleSheet.log({
			level: 'error',
			message: `error remove order ,error :${error}`,
		})

		return {
			success: false,
			message: `error remove order ,error :${error}`,
		}
	}
}

const addCompletedOrder = async (
	keyTable,
	order,
	title = titleCompletedOrder,
	headersCompletedOrder = configHeadersCompletedOrder
) => {
	try {
		const FormattingCell = require('./styleTable/FormattingCell')
		const getNameOrNumber = require('./../../config/function/getNameOrNumber')
		const moment = require('moment')
		const doc = new GoogleSpreadsheet(keyTable, serviceAccountAuth)

		await doc.loadInfo()
		const formatOrderToTable = order.map((el) => {
			return {
				'Номер чертежа': getNameOrNumber(el.order).name,
				Количество: el.amount,
				'Дата начала': el.date,
				'Дата окончания': el.dateEnd || moment().format('D/M/YYYY'),
			}
		})
		const sheet = doc.sheetsByTitle[title]

		if (!sheet) {
			//если страницы нет то создаем ее и добовляем туда заказ
			const createSheet = await createNewSheet(
				keyTable,
				headersCompletedOrder,
				title
			)

			if (createSheet.success) {
				await doc.loadInfo()
				const newSheet = doc.sheetsByTitle[title]

				await newSheet.addRows(formatOrderToTable)
				await newSheet.loadCells()
				await FormattingCell(
					newSheet,
					formatOrderToTable.length,
					headersCompletedOrder.length
				)
				return {
					success: true,
					message: 'add order completed',
				}
			} else {
				return {
					success: false,
					message: 'error create new sheet',
				}
			}
		} else {
			await sheet.addRows(formatOrderToTable)
			await sheet.loadCells()
			await FormattingCell(
				sheet,
				formatOrderToTable.length,
				headersCompletedOrder.length
			)
			return {
				success: true,
				message: 'add order completed',
			}
		}
	} catch (error) {
		Logger.errorGoogleSheet.log({
			level: 'error',
			message: `error add completed order,error :${error}`,
		})
		return {
			success: false,
			message: error,
		}
	}
}

/**
 *
 * @param {keyGoogleSheet} keyGoogleSheet
 * @returns {{idOrder:status}}  {idOrder:status}
 */
const getDataFormGoogleSheet = async (keyGoogleSheet) => {
	try {
		const doc = new GoogleSpreadsheet(keyGoogleSheet, serviceAccountAuth)
		await doc.loadInfo()
		const sheet  = doc.sheetsByTitle[titleSheet]//TODO:
		const getDataFromTable = await sheet.getRows()
		let res ={}
		
		getDataFromTable.forEach(element => {
			if(element.get('В работе')){
				res[element.get('id')] = element.get('В работе')
			}			
			
		});

		return res

	} catch (error) {

	}
}

const ControllerGoogleSheets = {
	createNewDoc,
	createNewSheet,
	addOrders,
	removeOrder,
	removeSheet,
	removeDoc,
	setUrgentOrder,
	addCompletedOrder,
	disabledUrgentOrder,
	createNewDocWithTrackOrder,
	addOrdersWithTrackOrder,
	createNewSheetWithTrackOrder,
	getDataFormGoogleSheet,
}

module.exports = ControllerGoogleSheets
