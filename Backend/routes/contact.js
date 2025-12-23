const ControllerContract = require("./../Controller/Contract");
const uniqid = require("uniqid");
const fs = require("fs");

module.exports = function (app) {
  app.post(`/contract/submitocntact`, async (req, res) => {
    const result = await ControllerContract.submitContract(req.body);
    if (result.success) res.send(result);
    res.status(500);
  });
  app.post("/contract/getcontract", async (req, res) => {
    const result = await ControllerContract.getContract(req.body);
    if (result.success) res.send(result.data);
    res.status(500);
  });
  app.post("/contract/endcontract", async (req, res) => {
    const result = await ControllerContract.endContract(req.body.idContract);
    if (result.success) res.send(result);
    res.status(500);
  });
  app.post("/contract/removecontract", async (req, res) => {
    const result = await ControllerContract.removeContract(req.body.idContract);
    if (result.success) res.send(result);
    res.status(500);
  });
  app.post("/contract/analysis", async (req, res) => {
    const contract = req.files.contract;
    const IDAnalysisContract = uniqid(contract.name);
    contract.mv(
      `${process.cwd()}/documents/exampleContract/${IDAnalysisContract}.${contract.name}`,
      (err) => console.log(err)
    );
    const result = await ControllerContract.analysisContract(
      req.files.contract.name,
      req.files.contract.data,
      IDAnalysisContract
    );
    if (contract.name != "pdf" && contract.name !== "docx") res.send(`bad file`);
    if (result) res.send(result);
    res.status(500);
  });
  app.get("/contract/getcontract/fordashboard", async (req, res) => {
   
    const result = await ControllerContract.getContractForDashBoard();
    if (result) res.send(result);
    res.status(500);
  });
};
