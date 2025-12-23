const messageInfoMachineToTelegram = async (data) => {
  //собираем текст ЗИП
  const sparePathText = data.sparePath.reduce((acum, currentValue) => {
    return acum + `${currentValue && currentValue.description}:   ${currentValue && currentValue.amount} шт; \n`;
  }, `ЗИП : \n`);
  //сервисная информация о станке ( номер и модель станка)
  const serviceDataMachineText = data.service
    .filter((el) => el.name != "numberContract")
    .reduce((acum, currentValue) => {
      return acum + `\n ${currentValue.placeholder} - ${currentValue.value}`;
    }, `\n`);
  //цвет станка
  const colorsMachineText = data.technicalSpecification.colorsMachine.reduce((acum, currentValue) => {
    return (
      acum +
      `${currentValue.description}: ${currentValue.color == "7002" ? "станд.цвет" : currentValue.color + "RAL"} \n`
    );
  }, `Цвет :\n`);
  // дата сдачи и начала контракта по станкам
  const dateEndContractText = data.dateContract
    .filter((el) => el.typeDate === "endDate")
    .reduce((acum, currentValue) => {
      return (
        acum +
        `${currentValue.placeholder} : ${new Intl.DateTimeFormat("ru", {
          weekday: "short",
          year: "2-digit",
          month: "long",
          day: "numeric",
        }).format(new Date(currentValue.value))}`
      );
    }, "\n");
    // информация о назначеных сотрудниках или если сотрудники не назначены сведение об этом
  if (data.performingStaff.length == 0) {
    return `${serviceDataMachineText} \n \n ${sparePathText} \n \n ${colorsMachineText} \n \n  ${dateEndContractText} \n \n не назначены исполнители`;
  } else {
    const ControllerEmployee = require("./../../Controller/Employee");
    const dataEmployees = await ControllerEmployee.getEmployeesOnParams({ id: data.performingStaff });
    const dataEmployeesText = dataEmployees.reduce((acum, currentValue) => {
      return acum + `- ${currentValue.name}  ${currentValue.surname} \n`;
    }, `\nЗакреплен за соотрудниками :\n`);
    return `${serviceDataMachineText} \n \n ${sparePathText} \n \n ${colorsMachineText} \n \n  ${dateEndContractText} \n \n  ${dataEmployeesText}`;
  }
};
module.exports = messageInfoMachineToTelegram;
