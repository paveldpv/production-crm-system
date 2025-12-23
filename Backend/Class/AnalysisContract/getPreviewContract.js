const fs = require("fs");

const { promisify } = require("util");
const readFileAsync = promisify(fs.readFile);

const pdfReadContract = require("./pdfReaderContract");
const docxReaderContract = require("./docxReaderContract");

const getPreviewContract = async (typeFile,data) => {
  //const file = await readFileAsync(pathFileContract);
  try {
    if (typeFile==='docx') {
      console.log(`read DOCX file`);
      return await docxReaderContract(data);
    } else if (typeFile==='pdf') {
      console.log(`read PDF file`);
      return await pdfReadContract(data);
    }
  } catch (error) {
    console.log(error);
    return `ERROR`;
  }
};

module.exports = getPreviewContract;
