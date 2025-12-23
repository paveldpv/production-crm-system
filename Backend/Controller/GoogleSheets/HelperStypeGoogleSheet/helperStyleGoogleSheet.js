const { GoogleAuth } = require('google-auth-library')
const { google } = require('googleapis')

const authToken = require('./../auth/auth.json')
const dictionaryStatusOrder = require('./../dataSpreadsheet/dictionaryStatusOrder')

const auth = new GoogleAuth({
	credentials: authToken,
	scopes: [
		'https://www.googleapis.com/auth/spreadsheets',
		'https://www.googleapis.com/auth/drive.file',
	],
})

const addDictionaryStatusOrder = async (
	KeyIdSheet,
	range,
	idPageSheet
) => {
	const service = google.sheets({ version: 'v4', auth })


	const conditionValues = dictionaryStatusOrder.map((statusOrder) => {
		return {
			userEnteredValue: statusOrder,
		}
	})

	await service.spreadsheets.batchUpdate({
		spreadsheetId: KeyIdSheet,
		requestBody: {
			requests: [
				{
					setDataValidation: {
						range: {
							sheetId: idPageSheet,
							startRowIndex: range.startRowIndex,
							endRowIndex: range.endRowIndex,
							startColumnIndex: 5,//5
							endColumnIndex: 6,
						},
						rule: {
							condition: {
								type: 'ONE_OF_LIST',
								values: conditionValues,
							},
							strict: true,
							showCustomUi: true,
						},
					},
				},
			],
		},
	})
}

const freezeCell = async (KeyIdSheet, range, sheetID) => {
	
	
	const service = google.sheets({ version: 'v4', auth })


	const res = await service.spreadsheets.batchUpdate({
		spreadsheetId: KeyIdSheet,
		requestBody: {
			requests: [
				{
					addProtectedRange: {
						protectedRange: {
							range: {
								startRowIndex: range.startRowIndex,
								endRowIndex: range.endRowIndex,
								startColumnIndex: 0,
								endColumnIndex: 5,
								sheetId: sheetID,
							},
							warningOnly: true,
							description: 'only admins table',
						},
					},
				},
			],
		},
	})

	
	
	
}

const HelperStyleGoogleSheet = {
	freezeCell,
	addDictionaryStatusOrder,
}

module.exports = HelperStyleGoogleSheet
