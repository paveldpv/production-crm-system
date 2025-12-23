const { createLogger, format, transports, info } = require('winston')
const { combine, timestamp, label, printf, colorize, prettyPrint } = format

const myFormat = printf(({ level, message, label, timestamp }) => {
	return `${timestamp} [${label}] ${level}: ${message}`
})

const generalInfo = createLogger({
	format: combine(label({ label: '[ALL_INFO]' }), timestamp(), myFormat),
	transports: [new transports.File({ filename: './Logs/allInfo.log', level: 'info' }),new transports.Console()],
})
const errorGoogleSheet = createLogger({
	format: combine(label({ label: '[ERROR_TABLE_SHEET_GOOGLE]' }), timestamp(), myFormat),
	transports: [new transports.File({ filename: './Logs/errorGoogleTable.log', level: 'error' }),new transports.Console()],
})
const generalError = createLogger({
	format: combine(label({ label: '[ALL_ERROR]' }), timestamp(), myFormat),
	transports: [new transports.File({ filename: './Logs/allError.log', level: 'error' }), new transports.Console()],
})
const botInfo = createLogger({
	format: combine(label({ label: '[BOT_INFO]' }), timestamp(), myFormat),
	transports: [new transports.File({ filename: './Logs/botInfo.log', level: 'info' })],
})
const botError = createLogger({
	format: combine(label({ label: '[BOT_ERROR]' }), timestamp(), myFormat),
	transports: [new transports.File({ filename: './Logs/botError.log', level: 'error' }), new transports.Console()],
})
const Logger = {
	generalError,
	generalInfo,
	botError,
	botInfo,
	errorGoogleSheet
}
module.exports = Logger
