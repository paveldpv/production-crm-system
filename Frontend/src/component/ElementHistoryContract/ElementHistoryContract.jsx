import { useContext, useCallback } from "react";
import { contextSetData } from "../../container/HistoryCreateMachine/HistoryCreateMachine";
import GoogleIcon from "../additional/GoogleIcon/GoogleIcon";
import "./ElementHistoryContract.css";

export default function ElementHistoryContract({
  idHistory,
  service = [],
  employees = [],
  startWorkInBuyer,
  payment,
  dateContract = [],
}) {
  const { setOpenAlert, setSelectHistoryContract,setOpenFullInformation } = useContext(contextSetData);
  const removeDataHistoryContract = () => {
    setSelectHistoryContract(idHistory);
    setOpenAlert(true);
  };
  const viewFullInformation =()=>{
    setSelectHistoryContract(idHistory)
    setOpenFullInformation(true)

  }

  const TypePayment = useCallback((type) => {
    switch (type) {
      case "VAT":
        return "с НДС";
      case "noVAT":
        return "Без НДС";
      case "Cash":
        return "Деньги";
      default:
        return "Без НДС";
    }
  }, []);
  return (
    <li className="elementHistoryContract">
      <div className="controlElements">
        <GoogleIcon icon={`aspect_ratio`} title={`Больше сведений`} onClick={viewFullInformation} />
        <GoogleIcon icon={`delete`} title={`Удалить все сведения о Контракте`} onClick={removeDataHistoryContract} />
      </div>
      <div className="dataHistoryContract">
        <ul className="serviceDataHistoryContract">
          {service.map((el, index) => (
            <li key={index}>
              <span>{el.placeholder}</span> : <span>{el.value}</span>
            </li>
          ))}
        </ul>
        {employees.length !== 0 ? (
          <ul className="employeesHistoryContract">
            {employees.map((employee, index) => (
              <ul key={index} className="boxEmployee">
                <GoogleIcon
                  icon={"person_apron"}
                  title={`${employee.surname} ${employee.name} тел:${employee.phone}`}
                />
              </ul>
            ))}
          </ul>
        ) : (
          <div className="nonEmployeeHistoryContract"> Исполнители не назначены</div>
        )}
       
        <div className="priceHistoryContract">
          <span>Цена</span>
          <span>{payment.value}</span>
          <span>{TypePayment(payment.selectType)}</span>
        </div>
        <div className="dateHistoryContract">
          {dateContract.map((date, index) => (
            <ul key={index}>
              <li>{date.placeholder}</li>
              <li>
                {new Intl.DateTimeFormat("ru", { year: "2-digit", month: "long", day: "numeric" }).format(
                  new Date(date.value)
                )}
              </li>
            </ul>
          ))}
        </div>
      </div>
    </li>
  );
}
