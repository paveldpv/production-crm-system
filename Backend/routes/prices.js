const ControllerPrice = require("./../Controller/Prices");

module.exports = function (app) {
  app.post(`/prices/getprice/couterpartyprice`, async (req, res) => {    //[]
    let params = req.body;
    let price = await ControllerPrice.getPriceIDPerformer(params);
    res.send(price); //[]
  });

  app.post(`/prices/getprice/pricedetail`, async (req, res) => {
    //[]
    //namedetail
  });
  app.get("/price/removeprice", async (req, res) => {
    let idPerformer = req.query.idPerformer;
    let result = await ControllerPrice.removePrice(idPerformer);
    res.send(result);
  });

  app.post(`/prices/addprice`, async (req, res) => {
    let idPerformer = req.files.files.name;
    let file = req.files.files.data;
    let result = await ControllerPrice.addPrice(JSON.parse(file), idPerformer);
    res.send(result);
  });
  app.post("/prices/adddetail", async (req, res) => {
    let newDetail = req.body;
    let result = await ControllerPrice.addNewDetailToPrice(newDetail);
    if (result.success) res.send(result);
    res.status(501);
  });

  app.post(`/prices/search`, async (req, res) => {
    let paramsSearch = req.body;
    let result = await ControllerPrice.searchPrices(paramsSearch);
    if (result) res.send(result);
    res.status(501);
  });

  app.delete("/price/deletedetail", async (req, res) => {
    let IDDetail = req.query.iddetail;
    let result = await ControllerPrice.deleteDetail(IDDetail);
    if(result)res.send(true)
    res.status(501)
  });

  app.get("/price/getdetail/byid",async(req,res)=>{
    let idDetail = req.query.id    
    let result = await ControllerPrice.getPiceDetailFromID(idDetail)
    if(result)res.send(result)
    res.status(501)
  })
  app.post("/price/updateprice/detail",async(req,res)=>{
    let updatePriceDetail = req.body
    let result = await ControllerPrice.redactPriceDetail(updatePriceDetail)
    if(result)res.send(result)
    res.status(501)
  })
};
