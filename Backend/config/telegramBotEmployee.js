const TOKEN = `` //токен бота для сотрудников - общий чат  он же выдает информацию о деталях и высылает чертежи
const employeeBot = require('node-telegram-bot-api')
const botEmployee = new employeeBot (TOKEN, { polling: true })

module.exports = botEmployee 