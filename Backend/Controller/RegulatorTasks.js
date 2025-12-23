const moment = require('moment')
const scalingOFCases = require('petrovich')
const ControllerEmployee = require('./Employee')
const botEmployee = require('./../config/telegramBotEmployee')
const idChanelEmployee = require('./../config/idChanel').rspkEmployee

const ControllerPerformerWithTrackOrders = require('./PerformersWithTrackOrders')

const ControllerGoogleSheets = require('./GoogleSheets/GoogleSheets')

const ControllerStatusOrderFromGoogleSheet = require('./StatusOrderFromGoogleSheet')
const ControllerOrders = require('./Orders')

class RegulatorTasks {
	#_WEEKENDS = ['saturday', 'sunday']
	#_moment = moment()
	#_TIME_SEND_MESSAGE_CONGRATULATION = 9
	#_TIME_SURVEY_GOOGLE_SHEET = ["7AM","8AM","9AM","10AM","11AM","12AM","1PM","2PM","3PM","4PM","5PM"]

	#_templateMessageCongratulation = (nameEmployees = []) => {
		//{name,surname,lastName}[]
		if (nameEmployees.length === 1) {
			const { name, surname, lastName } = nameEmployees[0]
			const caseScaling = scalingOFCases(
				{
					first: name,
					last: surname,
					middle: lastName,
				},
				'genitive'
			)

			return `Уважаемые коллеги, у нас локальный праздник - сегодня день рождение у :<b> ${
				caseScaling.last || ''
			} ${caseScaling.first || ''} ${
				caseScaling.middle || ''
			} </b> ,не забудем же пожать руку и поздравить)) \n Удачного трудового дня.`
		} else {
			let templateMessage = `Невиданное событие! , сразу у нескольких коллег из нашего коллектива сегодня праздник - День рождение `
			nameEmployees.forEach((fullName) => {
				const { name, surname, lastName } = fullName
				const caseScaling = scalingOFCases(
					{
						first: name,
						last: surname,
						middle: lastName,
					},
					'genitive'
				)

				templateMessage += `<b>\n ${caseScaling.last || ' '} ${
					caseScaling.first || ' '
				} ${caseScaling.middle || ' '} \n </b>`
			})
			templateMessage += ' \n Поздравим же! \n всем  удачного трудового дня'
			return templateMessage
		}
	}

	reportHappyBirthdayOnTelegram = async () => {
		const [currentTime, meridiem] = this.#_moment.format('LT').split(' ') //4:38 PM
		if (meridiem.toLowerCase() === 'pm') return
		if (currentTime.split(':')[0] !== this.#_TIME_SEND_MESSAGE_CONGRATULATION)
			return

		const employeeBirthday =
			await ControllerEmployee.getEmployeeCurrentDayBirthday()

		if (!employeeBirthday.success && employeeBirthday.data != 0) return
		const messageCongratulation = this.#_templateMessageCongratulation(
			employeeBirthday.data
		)

		await botEmployee.sendMessage(idChanelEmployee, messageCongratulation, {
			parse_mode: `HTML`,
		})

		//отправлять сообщение в телегу о поздравлении
	}

	changeTableOnStatusOrder = async () => {
		
	
		const dayWeek = this.#_moment.format('dddd') // Wednesday
		const dayIsNotWeekends = this.#_WEEKENDS.some(
			(day) => day.toLowerCase() == dayWeek.toLowerCase()
		)
		if (dayIsNotWeekends) return

		const [hour, ,anteMeridian] = this.#_moment.format('LT').split(/\:|\ /) //4:38 PM
		const timeIsSurveyGoogleSheet = this.#_TIME_SURVEY_GOOGLE_SHEET.some(time=>time===`${hour}${anteMeridian}`)
		if(!timeIsSurveyGoogleSheet)return


		const dataPerformerWithTrackOrder =
			await ControllerPerformerWithTrackOrders.getAllDataPerformerWithTrackOrder()

		if (dataPerformerWithTrackOrder.length === 0) return

		const requireFromGoogleSheet = []

		dataPerformerWithTrackOrder.forEach((dataPerformer) => {
			requireFromGoogleSheet.push(
				ControllerGoogleSheets.getDataFormGoogleSheet(
					dataPerformer.keyGoogleSheet
				)
			)
		})
		console.log(`run survey google sheet...`)

		const result = await Promise.all(requireFromGoogleSheet)
		let updateOrderStatus = {}
		result.forEach((element) => {
			updateOrderStatus = { ...updateOrderStatus, ...element }
		})

		if (Object.keys(updateOrderStatus).length === 0) return

		const checkDataAging =await ControllerStatusOrderFromGoogleSheet.checkForDataAging(updateOrderStatus)
		

		if(checkDataAging)return
		console.log('updating status');
		
		await ControllerStatusOrderFromGoogleSheet.updateDataStatusGoogleSheet(updateOrderStatus)

		await ControllerOrders.updateTrackingStatusOrders(updateOrderStatus)
		

		
		

		
	}
}

module.exports = RegulatorTasks
