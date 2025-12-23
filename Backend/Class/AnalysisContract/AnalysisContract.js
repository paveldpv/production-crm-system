const moment = require("moment");
require("moment-weekday-calc");
const Logger = require("./../../Logs/Logger");

class AnalysisContract {
  constructor(contract = "") {
    this.contract = contract;
  }
  unflat(src, count) {
    const result = [];
    for (let s = 0, e = count; s < src.length; s += count, e += count) result.push(src.slice(s, e));
    return result;
  }
  #getSparePath() {
    try {
      const arrStringContract = this.contract.split(/\r\n|\r|\n/g);
      const startAnchorIndex = arrStringContract.findIndex((text) => /Комплектация/gi.test(text));
      if (startAnchorIndex == -1) {
        Logger.generalError.log({ level: `error`, message: `error analysis spare path : not found КОМПЛЕКТАЦИЯ ` });
        return [
          {
            description: "не определен автоматически",
            amount: "не определен автоматически",
            performer: "не определен автоматически",
            done: false,
          },
        ];
      }

      const endAnchorIndex = arrStringContract
        .slice(startAnchorIndex)
        .findIndex((text) => /переходная втулка/gi.test(text) || /втулка переходная/gi.test(text));
      if (endAnchorIndex == -1) {
        Logger.generalError.log({ level: `error`, message: `error analysis spare path : not found ВТУЛКА ПРЕХОДНАЯ ` });
        return [
          {
            description: "не определен автоматически",
            amount: "не определен автоматически",
            performer: "не определен автоматически",
            done: false,
          },
        ];
      }

      const result = arrStringContract
        .slice(startAnchorIndex + 1, startAnchorIndex + endAnchorIndex + 1)
        .filter((el) => !!el)
        .map((text) => {
          let amount = 1;
          if (/шт/i.test(text)) {
            const amountIndex = text.split(` `).findIndex((text) => /шт/i.test(text));
            amount = parseInt(result[amountIndex]) || parseInt(result[amountIndex - 1]);
          }
          return {
            description: text,
            amount,
            performer: ``,
            done: false,
          };
        });

      return result;
    } catch (error) {
      Logger.generalError.log({ level: `error`, message: `error analysis spare path ERROR : ${error} ` });
      return [
        {
          description: "не определен автоматически",
          amount: "не определен автоматически",
          performer: "не определен автоматически",
          done: false,
        },
      ];
    }
  }
  #getParams() {
    const arrStringContract = this.contract.split(/\r\n|\r|\n/g);
    if (this.contract.length == 0) return;
    const startAnchor = arrStringContract.findIndex((text) => /Вид климатического/i.test(text));
    if (startAnchor == -1) {
      Logger.generalError.log({level:'error',message:`error method GET PARAMS,mot found Start anchor: ВИД КЛИМАТИЧЕСКОГО`})
      return [
        {
          value: `не определен автоматически`,
          description: `не определен автоматически`,
        },
      ];
    }
    const endAnchor = arrStringContract
      .slice(startAnchor) //последний индекс должен быть после первого поэтому поиск делаем после первого
      .findIndex((text) => /Комплектация/i.test(text) || /Перечень/i.test(text));

    const paramsMachine = arrStringContract.slice(startAnchor, endAnchor + startAnchor).filter((el) => !!el);

    const examinationRightParams = paramsMachine.some((el) => /масса/i.test(el));
    if (!examinationRightParams) {
      Logger.generalError.log({level:'error',message:`error method GET PARAMS,mot found Control anchor : МАССА`})
      return [
        {
          value: `не определен автоматически`,
          description: `не определен автоматически`,
        },
      ];
    }

    let additionalParam = ``; //переменая к уоторую буду записывать доп паратметр

    let result = paramsMachine
      .map((el, index) => {
        if (/:/.test(el) && index != 0) {
          additionalParam = el;
          return;
        } else if (/-/.test(el) && !parseInt(el) && !/гост/gi.test(el)) return `${additionalParam}  ${el}`; //проверяем что не нельзя интрпретировать как число и нет слова ГОСТ и если условие выполнено контентерируем доп название параметра с текущем
        return el;
      })
      .filter((el) => !!el);

    return this.unflat(result, 2).map((el) => {
      return { value: el[1], description: el[0] };
    });
  }
  #getColorsMachine() {
    if (this.contract.length == 0) return;
    //тут функия для извленчения цвета станков но пока нет таких договоров что бы посмотреть их
    return  [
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
    ];
  }
  #getNumberContract() {
    if (this.contract.length == 0) return;
    const positionNumberContract = this.contract.split(` `).indexOf(`№`); //+1 так как нам необходимо следуещее слово после №
    if(positionNumberContract==-1){
      Logger.generalError.log({level:'error',message:'error method get number contract : position number contract = -1'})
      return
    }
    return this.contract.split(` `)[positionNumberContract + 1] || `не определен автоматически`;
  }
  #getModelMachine() {
    if (this.contract.length == 0) return;
    const dataModelMachine = require("./dataModelMachine");
    const modelMachine = dataModelMachine.filter((el) =>
      this.contract.split(` `).some((word) => {
        let reg = new RegExp(el, "gi");
        return reg.test(word);
      })
    );
    return modelMachine.length == 1 ? modelMachine[0] : `не определен автоматически`;
  }
  #getParamsStartWorkInBuyer() {
    if (this.contract.length == 0) return;
    let amountWord = 0;
    this.contract.split(` `).forEach((el) => {
      if (/ПНР/.test(el)) amountWord++;
    });
    if (amountWord < 2) {
      return {
        on: false,
        price: null,
        selectType: `noVAT`,
      };
    } else {
      return {
        on: true,
        price: null,
        selectType: `noVAT`,
      };
    }
  }
  #getRequisites(member, flag) {
    if (this.contract.length == 0) return;
    if (member.includes(`покупатель`)) {
      const indexBuyer = this.contract.split(/\s/).lastIndexOf(flag);
      if (indexBuyer === -1) return "не определен автоматически";
      return this.contract.split(/\s/)[indexBuyer + 1] || this.contract.split(/\s/)[indexBuyer + 2];
    } else {
      const indexExecutor = this.contract.split(/\s/).indexOf(flag);
      if (indexExecutor === -1) return "не определен автоматически";
      return this.contract.split(/\s/)[indexExecutor + 1] || this.contract.split(/\s/)[indexExecutor + 2];
    }
  }
  #getFullName(members) {
    if (this.contract.length == 0) return;
    const regMembersAnchor = members.map((member) => new RegExp(member, "i"));
    //ищем индекс которые совпадал бы из с одним из значений из массива с регулярками соствленого из слов якорейи и это слово якоорю должно стоять после слово РЕКВЕЗИТЫ - это будет первое слово которое нам нужно а последнее » - этот символ но уже после слова якоря

    let anchorEnd = new RegExp("»");
    let candidateEndRequisites = undefined;
    let candidateMember = undefined;
    const indexMemberStart = this.contract.split(` `).findIndex((text, index) => {
      candidateEndRequisites = /реквизиты/i.test(text) ? index : candidateEndRequisites;
      candidateMember = regMembersAnchor.some((reg) => reg.test(text)) ? index : candidateMember;
      candidateMember > candidateEndRequisites 
      return candidateMember > candidateEndRequisites && candidateEndRequisites;
    });
    const indexMemberEnd = this.contract.split(` `).findIndex((text, index) => {
      if (index < indexMemberStart) return false;
      return anchorEnd.test(text);
    });

    const pathRequisites = this.contract.split(` `).slice(indexMemberStart, indexMemberEnd + 1);
    return pathRequisites[pathRequisites.length - 1];
  }
  #getDate() {
    const arrStringContract = this.contract.split(` `).filter((el) => !!el);
    // определяем дату подписания контракта
    const startAnchorIndex = arrStringContract.findIndex((text) => /Рязань/i.test(text));
    const endAnchorIndex = arrStringContract.slice(startAnchorIndex).findIndex((text) => /год/gi.test(text));
    const strDate = arrStringContract.slice(startAnchorIndex + 1, endAnchorIndex + startAnchorIndex).join(` `);
    if (startAnchorIndex == -1 || strDate.length > 50)
      return {
        startDate: moment().format(`YYYY-MM-DD`),
        endDate: moment().format(`YYYY-MM-DD`),
      };
    moment.locale("ru");
    const startDate = moment(strDate, "DD MMMM YYYY").format("YYYY-MM-DD ");
    //определяем срок выполнения контракта

    const startAnchorEndDate = arrStringContract.findIndex(
      (text, index, arr) =>
        /срок/gi.test(text) && (/изготовления/gi.test(arr[index + 1]) || /поставки/gi.test(arr[index + 1]))
    );
    if (startAnchorEndDate == -1) {
      return {
        startDate: startDate,
        endDate: moment().format(`YYYY-MM-DD`),
      };
    }
    const countDayContract = arrStringContract.slice(startAnchorEndDate).find((text) => parseInt(text));

    
    return {
      startDate: startDate,
      endDate:
        countDayContract != -1
          ? moment(startDate, "YYYY-MM-DD ").addWorkdays(80).format("YYYY-MM-DD ")
          : moment().format(`YYYY-MM-DD`),
      countDayContract,
    };
  }

  //method//
  getService() {
    return [
      { name: `numberMachine`, placeholder: `номер станка`, value: undefined },
      { name: `numberContract`, placeholder: `номер договора`, value: this.#getNumberContract() }, //? первое вхождение после №
      { name: `machine`, placeholder: `модель станка`, value: this.#getModelMachine() }, //? вхождение спецификация и наименование
    ];
  }
  getBuyerInfo() {
    const anchorBuyer = require("./Anchors/anchorBuyer");
    return [
      { placeholder: `name`, name: `NAME`, value: this.#getFullName(anchorBuyer) },
      { placeholder: `ИНН`, name: `INN`, value: this.#getRequisites(anchorBuyer, "ИНН") }, //?реквизиты покупатель или заказчик инн
      { placeholder: `КПП`, name: `KPP`, value: this.#getRequisites(anchorBuyer, "КПП") }, //?
      { placeholder: `ОГРН`, name: `OGRN`, value: this.#getRequisites(anchorBuyer, "ОГРН") },
      { placeholder: `р/сч`, name: `r_check`, value: undefined },
      { placeholder: `к/сч`, name: `k_check`, value: undefined },
      { placeholder: `бик`, name: `BIK`, value: this.#getRequisites(anchorBuyer, "БИК") },
      { placeholder: `телефон`, name: `PHONE`, value: undefined },
      { placeholder: `почта`, name: `EMAIL`, value: undefined },
      { placeholder: `сайт`, name: `WEBSITE`, value: undefined },
      { placeholder: `почтовый адресс`, name: `POSTAL_ADDRESS`, value: undefined },
    ];
  }
  getExecutorInfo() {
    const anchorExecutor = require("./Anchors/anchorExecutor");
    return [
      { placeholder: `name`, name: `NAME`, value: this.#getFullName(anchorExecutor) },
      { placeholder: `ИНН`, name: `INN`, value: this.#getRequisites(anchorExecutor, "ИНН") }, //??реквизиты покупатель или заказчик инн
      { placeholder: `КПП`, name: `KPP`, value: this.#getRequisites(anchorExecutor, "КПП") }, //?
      { placeholder: `ОГРН`, name: `OGRN`, value: this.#getRequisites(anchorExecutor, "ОГРН") },
      { placeholder: `р/сч`, name: `r_check`, value: undefined },
      { placeholder: `к/сч`, name: `k_check`, value: undefined },
      { placeholder: `бик`, name: `BIK`, value: this.#getRequisites(anchorExecutor, "БИК") },
      { placeholder: `телефон`, name: `PHONE`, value: undefined },
      { placeholder: `почта`, name: `EMAIL`, value: undefined },
      { placeholder: `сайт`, name: `WEBSITE`, value: undefined },
      { placeholder: `почтовый адресс`, name: `POSTAL_ADDRESS`, value: undefined },
    ];
  }
  getDateContract() {
    const { endDate, startDate, countDayContract } = this.#getDate();
    return [
      {
        placeholder: `дата начала контракта`,
        typeDate: `startDate`,
        value: startDate,
      },
      {
        placeholder: `дата окончания контракта`,
        typeDate: `endDate`,
        value: endDate,
        countDayContract,
      },
      {
        placeholder: `дата создания документа`,
        typeDate: `createDate`,
        value: moment().format(`YYYY-MM-DD`),
      },
    ];
  }
  getPayment() {}
  getSparePath() {
    return this.#getSparePath();
  }
  getStartWorkInBuyer() {
    const result = this.#getParamsStartWorkInBuyer();
    return {
      on: result.on,
      name: `startWorkInBuyer`,
      payment: {
        price: result.price,
        selectType: result.selectType,
      },
    };
  }
  getTechnicalSpecification() {
    return {
      colorsMachine: this.#getColorsMachine(),
      params: this.#getParams(),
    };
  }
}
module.exports = AnalysisContract;
