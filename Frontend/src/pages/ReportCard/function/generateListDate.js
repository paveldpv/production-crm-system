import moment from "moment";

export const generateListDate = (year, month, data) => {
  const _moment = moment();
  const currentDate = _moment.format("YYYYMMDD");

  if(!year || !month){
      const [year, month] = _moment.format("YYYY-MM").split("-");
      const emptyData = new Array(moment(`${month}-${year}`, "M-Y").daysInMonth()).fill(` `);
      return emptyData.map((day, index) => {
        const tDay = moment(`${year}${month}${index + 1}`, "YYYYMMDD");
        //console.log(`index  :${ index} ,${tDay.format("MMM Do YY") === moment().format("MMM Do YY")}`);
        return {
          ...day,
          dayWeek: tDay.format("dddd"),
          dayNumber: index + 1,
          isCurrentDay: tDay.format("MMM Do YY") === moment().format("MMM Do YY"),
          isActiveCell:
            moment(currentDate).isAfter(tDay.format("YYYYMMDD")) ||
            currentDate === tDay.format("YYYYMMDD"),
        };
      });
  }


  let initialDate = data || new Array(moment(`${month}-${year}`, "M-Y").daysInMonth()).fill(` `);

 

  return initialDate.map((day, index) => {
    const tDay = moment(`${year}${month}${index + 1}`, "YYYYMMDD");
    //console.log(`index  :${ index} ,${tDay.format("MMM Do YY") === moment().format("MMM Do YY")}`);
    return {
      ...day,
      dayWeek: tDay.format("dddd"),
      dayNumber: index + 1,
      isCurrentDay: tDay.format("MMM Do YY") === moment().format("MMM Do YY"),
      isActiveCell:
        moment(currentDate).isAfter(tDay.format("YYYYMMDD")) ||
        currentDate === tDay.format("YYYYMMDD"),
    };
  });
};
