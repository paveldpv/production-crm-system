const DB_CONFIG = require("../DB/idMongoDB");
const mongoose = require("mongoose");
mongoose.connect(DB_CONFIG.URL_DB);

const jobTitleSchema = require("./../DB/dbJobTitle");
const dbJobTile = mongoose.model("JobTitle", jobTitleSchema);

const getAllJobTitle = async () => {
  return await dbJobTile.find();
};
const deleteJobTitle = async (id) => {
  const ControllerEmployee = require("./Employee");

  try {
    const changeUsingJobTitle = await ControllerEmployee.getEmployeesOnParams({jobTitle:id});
    if(changeUsingJobTitle.length!=0)return 'denied'
    await dbJobTile.deleteOne({ id: id });
    return 'success';
  } catch (error) {
    return false;
  }
};
const submitJobTitle = async (jobTitle) => {
  try {
    const changeJobTitle = await dbJobTile.find({ id: jobTitle.id });

    if (changeJobTitle.length != 0) {
      const updateJobTitle = await dbJobTile.updateOne(
        { id: jobTitle.id },
        jobTitle
      );
    } else {
      const newJobTitle = new dbJobTile(jobTitle);
      await newJobTitle.save();
    }

    return true;
  } catch (error) {
    console.log(error);
    return false;
  }
};
const getJobTitleOnParams = async (param) => {
  return await dbJobTile.find(param);
};

const ControllerJobTitle = {
  getAllJobTitle,
  deleteJobTitle,
  submitJobTitle,
  getJobTitleOnParams,
};
module.exports = ControllerJobTitle;
