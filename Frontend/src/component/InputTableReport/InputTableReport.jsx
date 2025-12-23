import { Tooltip } from "@mui/material";
import { useMemo, memo } from "react";
import { dataInputTableReport } from "./dataInputTableReport";
import "./InputTableReport.css";

function InputTableReport({ dataEmployee, setDataMonth, indexDate, setModalOpen, dataMonth }) {
  const selectedDate = useMemo(() => dataMonth[indexDate], []);

  const handlerClick = (value) => {
    dataMonth[indexDate][dataEmployee.id] = value;
    setDataMonth(dataMonth);
    setModalOpen(false);
  };
  return (
    <div className="inputTableReport">
      <fieldset>
        <legend>Инфо.Сотрудника</legend>
        <div className="infoInputTableReport">
          <ul>
            <li>{dataEmployee?.surname}</li>
            <li>{dataEmployee?.name}</li>
            {dataEmployee.lastName && <li>{dataEmployee.lastName}</li>}
          </ul>
          <ul>
            <li>{selectedDate.dayWeek}</li>
            <li>{selectedDate.dayNumber} число</li>
          </ul>
        </div>
      </fieldset>
      <fieldset>
        <legend>кол.отработаных часов</legend>
        <ul className="amountHoursWorking">
          {dataInputTableReport.map((el, index) => (
            <Tooltip title={el.description} key={index}>
              <button onClick={() => handlerClick(el)}>
                <p>{el.value}</p>
              </button>
            </Tooltip>
          ))}
        </ul>
      </fieldset>
    </div>
  );
}
export default memo(InputTableReport);
