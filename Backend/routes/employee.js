const ControllerEmployee = require("./../Controller/Employee");

module.exports = function (app) {
  app.post("/employee/submitemployee", async (req, res) => {
    const result = await ControllerEmployee.submitEmployee(req.body);
    if (result) res.send(`ok`);
    res.status(500);
  });
  app.post("/employee/uploadphoto", async (req, res) => {
    const file = req.files.photo;
    await file.mv(
      `${process.cwd()}/dataFiles/PhotoEmployee/${file.name}.jpg`,
      (err) => err && console.log(`error addition photo employee`, err)
    );
  });
  app.post("/employee/getallemployees", async (req, res) => {
    res.send(await ControllerEmployee.getAllEmployees());
  });
  app.post("/employee/removeemployee", async (req, res) => {
    const id = req.body.id;
    const result = await ControllerEmployee.removeEmployee(id);
    if (result) res.send(`ok`);
    res.status(500);
  });
  app.post(`/employee/getemployeeonparams`, async (req, res) => {
    const params = req.body;
    res.send(await ControllerEmployee.getEmployeesOnParams(params));
  });
  app.get('/employee/getbirthday',async(req,res)=>{
		
		const numberMonth = Number(req.query.numberMonth) || 0	
		
		const result = await ControllerEmployee.getEmployeesForMonthBirthday(numberMonth)
		if(result.success)res.send(result.data)
		
		res.status(500)
  })
};
