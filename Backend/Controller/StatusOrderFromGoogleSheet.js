const DB_CONFIG = require('../DB/idMongoDB')
const mongoose = require('mongoose')

const statusOrderFromGoogleSheetSchema = require('../DB/dbStatusOrderFromGoogleSheet')
const statusOrderFromGoogleSheet = mongoose.model(
	'statusOrderFromGoogleSheet',
	statusOrderFromGoogleSheetSchema
)

const CRC32 = require('crc-32')
const Logger = require('../Logs/Logger')

const updateDataStatusGoogleSheet = async (data) => {
	try {
		const checksum = CRC32.bstr(JSON.stringify(data), '0')
		await statusOrderFromGoogleSheet.findOneAndUpdate(
			{ ID: "SOLITARY" },
			{ $set: { data, checksum } }
		)
	} catch (error) {
		Logger.generalError.log({
			level: 'error',
			message: `error update data status google sheet ,data:${data},error:${error}`,
		})
	}
}

/**
 *
 * @param {{idOrder:status}} newData
 * @returns boolean => if true is data outdated
 */
const checkForDataAging = async (newData) => {
	const checksum = CRC32.bstr(JSON.stringify(newData), '0')

	try {
		const checkingData = await statusOrderFromGoogleSheet.find({
			ID: 'SOLITARY',
		})

		if (checkingData.length === 0) {
			const initialStatusOrder = {
				data: newData,
				checksum,
				ID: 'SOLITARY',
			}

			const initialData = new statusOrderFromGoogleSheet(initialStatusOrder)
			await initialData.save()
			return true
		} else {
			return checkingData[0].checksum === checksum
		}
	} catch (error) {
		Logger.generalError.log({
			level: 'error',
			message: `error check for data aging, data:${newData},error :${error}`,
		})
	}
}

const ControllerStatusOrderFromGoogleSheet = {
	updateDataStatusGoogleSheet,
	checkForDataAging,
}

module.exports = ControllerStatusOrderFromGoogleSheet
