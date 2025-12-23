const dateToColor = require("./DateToColor");
const moment = require("moment");
const styleTable = require("./styleTable");

const FormattingCell = async (sheet, lengthArrAdd, columnLength) => {
  try {
    const bgColor = await dateToColor(moment().format("M/YYYY"));
    const lastEntry = sheet.rowCount - lengthArrAdd;
    const countRows = sheet.rowCount;

    for (let i = 0; i < columnLength; i++) {
      for (let j = lastEntry; j < countRows; j++) {
        const cell = sheet.getCell(j, i);
        cell.padding = { top: 5, bottom: 5, left: 5, right: 5 };
        cell.borders = styleTable.borders;
        cell.horizontalAlignment = "CENTER";
        cell.backgroundColor = bgColor;
        cell.textFormat = styleTable.formatText;
      }
    }

    await sheet.saveUpdatedCells();
  } catch (error) {
    throw error;
  }
};
module.exports = FormattingCell;
