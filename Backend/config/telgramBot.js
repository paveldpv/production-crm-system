const TOKEN   = ``// бот выслает в чат информацию о заказах и закупках

const RspkBot = require('node-telegram-bot-api')
const bot = new RspkBot(TOKEN, { polling: true })

module.exports = bot
