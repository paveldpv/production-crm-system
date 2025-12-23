const cliProgress = require("cli-progress");

var mammoth = require("mammoth");

const AnalysisContract = require("./AnalysisContract");

const docxReaderContract = async (buffer) => {
  let text = await mammoth.extractRawText({ buffer: buffer });
  
  const contract = new AnalysisContract(text.value);
  return contract
  
};
module.exports = docxReaderContract;
