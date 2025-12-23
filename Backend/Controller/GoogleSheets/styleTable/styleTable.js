const colorHeaders = { red: 0.717, blue: 0.8, green: 0.887, alpha: 1 }
const colorUrgentOrder = { red: 0.917, blue: 0.7, green: 0.787, alpha: 1 }
const borders = {
  bottom: {
    width: 2,
    color: { red: 0.262, blue: 0.02, green: 0.262, alpha: 1 },
    style: 'SOLID',
    colorStyle: { themeColor: 'LINK' },
  },
  top: {
    width: 2,
    color: { red: 0.262, blue: 0.02, green: 0.262, alpha: 1 },
    style: 'SOLID',
    colorStyle: { themeColor: 'LINK' },
  },
  left: {
    width: 2,
    color: { red: 0.262, blue: 0.02, green: 0.262, alpha: 1 },
    style: 'SOLID',
    colorStyle: { themeColor: 'LINK' },
  },
  right: {
    width: 2,
    color: { red: 0.262, blue: 0.02, green: 0.262, alpha: 1 },
    style: 'SOLID',
    colorStyle: { themeColor: 'LINK' },
  },
}
const formatText = {
  italic: true,
  fontSize: 12,
  fontFamily: 'Roboto',
}
const formatTextUrgentOrder = {
  italic: true,
  bold: true,
  fontSize: 13,
  fontFamily: 'Roboto',
}

const statusOrder = {}
const styleTable = {
  colorHeaders,
  borders,
  colorUrgentOrder,
  formatText,
  formatTextUrgentOrder,
  statusOrder,
}

module.exports = styleTable
