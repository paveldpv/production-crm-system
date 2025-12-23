const moment = require('moment');

const getStatusFromPeriodContract = ({ startDate, endDate }) => {
  const _startDate = moment(startDate);  
  const _endDate = moment(endDate);

 if(!_startDate.format || !_endDate.format()){
  return {
    interest: 100,
    char:'%'
  };
 }

  if (_endDate === "Invalid date" || _startDate === "Invalid date" ) {
    return {
      interest: 100,
      char:'%'
    };
  }

  const passedDays = moment().diff(_startDate, "days");  
  const allDaysContract = _endDate.diff(_startDate, "days");
 

  
  if (passedDays >= allDaysContract) {
    return {
      interest: 100,
      char:'%',
      allDaysContract,passedDays
    };
  } else {
    return {
      interest: Math.ceil((100 * passedDays) / allDaysContract),
      char:'%',allDaysContract,passedDays
    };
  }
};
module.exports = getStatusFromPeriodContract