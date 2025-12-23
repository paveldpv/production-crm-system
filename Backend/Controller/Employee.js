const fs = require('fs')
const DB_CONFIG = require('../DB/idMongoDB')
const mongoose = require('mongoose')
mongoose.connect(DB_CONFIG.URL_DB)
const moment = require('moment')

const employeeSchema = require('./../DB/dbSchemaEmployee')
const dbEmployee = mongoose.model('Employee', employeeSchema)

const readdir = require('./../config/function/ReadDirAsync')
const Logger = require('./../Logs/Logger')

const getAllEmployees = async () => {
	const ControllerJobTitle = require('./JobTitle')
	const employees = await dbEmployee.find() //находим все сотрудников

	const photos = (
		await readdir(`${process.cwd()}/dataFiles/PhotoEmployee/`)
	).map((photo) => photo.split(`.`)[0]) // все фотографии сотрудников
	const idJobTitle = [
		...new Set(employees.map((employee) => employee.jobTitle)),
	]
	const currentJobsTitle = await ControllerJobTitle.getJobTitleOnParams({
		id: idJobTitle,
	}) //получаем испольуземые должности
	const allEmployee = JSON.parse(JSON.stringify(employees)).map(
		(employee, index, arr) => {
			return {
				...employee,
				photo: photos.some((photo) => photo == employee.id)
					? `service/PhotoEmployee/${employee.id}.jpg`
					: NaN,
				jobTitle:
					currentJobsTitle.find(
						(jobTitle) => jobTitle.id == employee.jobTitle
					) || NaN,
			}
		}
	)
	return allEmployee
}
const checkAllowNotify = async (idEmployees = []) => {
	//на входе ИД сотрудников на выходе массив ИД телеграма людей которые согласились на рассклку
	const employees = await dbEmployee.find({
		id: idEmployees,
		allowNotify: true,
	})
	return employees.map((el) => el.IDTelegram)
}

const submitEmployee = async (employee) => {
	try {
		const changeEmployee = await dbEmployee.find({ id: employee.id })
		if (changeEmployee.length != 0) {
			Logger.generalInfo.log({
				level: 'info',
				message: `update employee ${employee.id}`,
			})
			const updateEmployee = await dbEmployee.updateOne(
				{ id: employee.id },
				employee
			)
		} else {
			Logger.generalInfo.log({
				level: 'info',
				message: `create new employee ${employee.id}`,
			})
			const newEmployee = new dbEmployee(employee)
			await newEmployee.save()
		}
		return true
	} catch (error) {
		Logger.generalError.log({
			level: 'error',
			message: `error update or create new employee ${employee.id}`,
		})
		return false
	}
}
const removeEmployee = async (id) => {
	console.log(`remove employee for ID  `, id)
	try {
		const removeEmployee = await dbEmployee.findOneAndDelete({ id: id })
		const changePhoto = (
			await readdir(`${process.cwd()}/dataFiles/PhotoEmployee/`)
		).find(
			//проверяем есть ли фото сотрудника
			(namePhoto) => namePhoto.split(`.`)[0] === id
		)
		if (changePhoto) {
			fs.unlink(
				`${process.cwd()}/dataFiles/PhotoEmployee/${changePhoto}`,
				(err, res) => {
					console.log(err)
				}
			)
		}
		const ControllerContract = require('./Contract')
		const resultRemoveEmployee = await ControllerContract.removeEmployee(id)
		//еще нужно будет удалять сотрудника из всех контрактов
		return resultRemoveEmployee
	} catch (error) {
		Logger.generalError.log({
			level: 'error',
			message: `error remove employee ${employee.id}`,
		})
		return false
	}
}
const getEmployeesOnParams = async (params) => {
	let detailEmployee = await dbEmployee.find(params)

	const photos = (
		await readdir(`${process.cwd()}/dataFiles/PhotoEmployee/`)
	).map((photo) => photo.split(`.`)[0])
	const dataEmployee = JSON.parse(JSON.stringify(detailEmployee)).map(
		(employee) => {
			return {
				...employee,
				photo: photos.some((photo) => photo == employee.id)
					? `service/PhotoEmployee/${employee.id}.jpg`
					: NaN,
			}
		}
	)
	return dataEmployee
}

const getEmployeesForMonthBirthday = async (numberMonth) => {
	try {
		//сделать одекватный вывод
		const str = `this.birthday!=null &&  this.birthday.getMonth() == ${numberMonth}`
		const employeeBirthdayThisMonth = await dbEmployee.find(
			{
				$where: str,
			},
			{ name: 1, surname: 1, lastName: 1, birthday: 1 }
		)
		return {
			success: true,
			data: employeeBirthdayThisMonth,
		}
	} catch (error) {
		Logger.generalError.log({
			level: 'error',
			message: `error get employees for number month ,error = ${error}`,
		})
		return {
			data: [],
			success: false,
		}
	}
}

const getEmployeeCurrentDayBirthday = async () => {
	try {
		const _moment = moment()
		const currentMonth = _moment.format('M')

		const currentDay = _moment.format('D')

		const query = `this.birthday!=null &&  this.birthday.getMonth() == ${
			currentMonth - 1
		} && this.birthday.getDate()== ${currentDay} `

		const employees = await dbEmployee.find(
			{
				$where: query,
			},
			{ name: 1, surname: 1, lastName: 1, birthday: 1 }
		)

		return {
			data: employees,
			success: true,
		}
	} catch (error) {
		Logger.generalError.log({
			level: 'error',
			message: `error get birthday  current day,error :${error}`,
		})
		return {
			data: [],
			success: false,
		}
	}
}

const ControllerEmployee = {
	getAllEmployees,
	submitEmployee,
	removeEmployee,
	getEmployeesOnParams,
	checkAllowNotify,
	getEmployeesForMonthBirthday,
	getEmployeeCurrentDayBirthday,
}

module.exports = ControllerEmployee
