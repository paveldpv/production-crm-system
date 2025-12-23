const cliProgress = require("cli-progress");

const pdf = require("pdf-parse");
const AnalysisContract = require("./AnalysisContract");

const pdfReaderContract = async(buffer)=>{
   let text = await pdf(buffer)   
   const contract = new AnalysisContract(text.text)
   return contract
}
module.exports = pdfReaderContract