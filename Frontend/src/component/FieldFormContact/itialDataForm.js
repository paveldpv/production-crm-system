import moment from "moment";

export const initialDataForm = (
  service = undefined,
  dateContract = undefined,
  executorInfo = undefined,
  buyerInfo = undefined,
  payment = undefined,
  technicalSpecification = undefined,
  startWorkInBuyer = undefined,
  performingStaff = undefined,
  sparePath = undefined
) => {
  return {
    performingStaff: performingStaff || [], //+
    sparePath:
      !sparePath || sparePath.length === 0 ? [{ description: ``, amount: ``, performer: ``, done: false }] : sparePath, //+
    service:
      !service || service.length === 0
        ? [
            { name: `numberMachine`, placeholder: `номер станка`, value: undefined },
            { name: `numberContract`, placeholder: `номер договора`, value: undefined },
            { name: `machine`, placeholder: `модель станка`, value: `1М63` },
            { name: `descriptionMachine`, placeholder: `быстрое описание`, value: undefined },
          ]
        : service,
    dateContract:
      !dateContract || dateContract.length === 0
        ? [
            {
              placeholder: `дата начала контракта`,
              typeDate: `startDate`,
              value: moment().format(`YYYY-MM-DD`),
            },
            {
              placeholder: `дата окончания контракта`,
              typeDate: `endDate`,
              value: moment().format(`YYYY-MM-DD`),
            },
            {
              placeholder: `дата создания документа`,
              typeDate: `createDate`,
              value: moment().format(`YYYY-MM-DD`),
            },
          ]
        : dateContract,
    executorInfo:
      !executorInfo || executorInfo.length === 0
        ? [
            //{ placeholder: `name`, name: `NAME`, value: undefined },
            { placeholder: `ИНН`, name: `INN`, value: undefined },
            { placeholder: `КПП`, name: `KPP`, value: undefined },
            { placeholder: `ОГРН`, name: `OGRN`, value: undefined },
            { placeholder: `р/сч`, name: `r_check`, value: undefined },
            { placeholder: `к/сч`, name: `k_check`, value: undefined },
            { placeholder: `бик`, name: `BIK`, value: undefined },
            { placeholder: `телефон`, name: `PHONE`, value: undefined },
            { placeholder: `почта`, name: `EMAIL`, value: undefined },
            { placeholder: `сайт`, name: `WEBSITE`, value: undefined },
            { placeholder: `почтовый адресс`, name: `POSTAL_ADDRESS`, value: undefined },
          ]
        : executorInfo,
    buyerInfo:
      !buyerInfo || buyerInfo.length == 0
        ? [
            //{ placeholder: `name`, name: `NAME`, value: undefined },
            { placeholder: `ИНН`, name: `INN`, value: undefined },
            { placeholder: `КПП`, name: `KPP`, value: undefined },
            { placeholder: `ОГРН`, name: `OGRN`, value: undefined },
            { placeholder: `р/сч`, name: `r_check`, value: undefined },
            { placeholder: `к/сч`, name: `k_check`, value: undefined },
            { placeholder: `бик`, name: `BIK`, value: undefined },
            { placeholder: `телефон`, name: `PHONE`, value: undefined },
            { placeholder: `почта`, name: `EMAIL`, value: undefined },
            { placeholder: `сайт`, name: `WEBSITE`, value: undefined },
            { placeholder: `почтовый адресс`, name: `POSTAL_ADDRESS`, value: undefined },
          ]
        : buyerInfo,
    payment: !payment
      ? {
          selectType: `noVAT`,
        }
      : payment,
    technicalSpecification: !technicalSpecification
      ? {
          params: [
            {
              value: undefined,
              description: undefined,
              placeholderValue: "параметр",
              placeholderDescription: `название параметра`,
            },
          ],
          colorsMachine: [
            {
              description: `Станины`,
              typeUnit: `fillBase`,
              color: `7002`, //RAL
              hexColor: ``,
            },
            {
              description: "Каретки",
              typeUnit: `fillCarrier`,
              color: `7002`,
              hexColor: ``,
            },
            {
              description: "Коробки подач",
              typeUnit: `fillGearBox`,
              color: `7002`,
              hexColor: ``,
            },
            {
              description: "Задняя бабка",
              typeUnit: `fillTailstock`,
              color: `7002`,
              hexColor: ``,
            },
            {
              description: "Фартука",
              typeUnit: `fillApron`,
              color: `7002`,
              hexColor: ``,
            },
            {
              description: "Передней бабки",
              typeUnit: `fillHeadstock`,
              color: `7002`,
              hexColor: ``,
            },
          ],
        }
      : technicalSpecification,
    startWorkInBuyer: !startWorkInBuyer
      ? {
          on: false,
          name: `startWorkInBuyer`,
          payment: {
            price: undefined,
            selectType: `noVAT`,
          },
        }
      : startWorkInBuyer,
    documents: [],
  };
};
