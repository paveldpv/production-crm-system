import { Tooltip } from "@mui/material";
import Modal from "@mui/material/Modal";
import { useMemo, useState } from "react";
import CellReportTable from "../CellReportTable/CellReportTable";

import InputTableReport from "../InputTableReport/InputTableReport";
import "./TableReportCard.css";

export default function TableReportCard({
  dataMonth = [],
  employees = [],
  currentMontName = ``,
  setDataMonth,
  currentYear,
}) {
  const autoFillValue = useMemo(() => {
    const fillValue = {};
    employees.forEach((employee) => {
      fillValue[employee.id] = { description: "часов", value: "8" };
    });
    return fillValue;
  }, [employees]);

  const [modalOpen, setModalOpen] = useState(false);

  const [dataSelectedEmployee, setDataSelectedEmployee] = useState({ idEmployee: null, indexDate: null });
  const [idEmployeePreview, setIdEmployeePreview] = useState(null);

  const closePreview = (e) => {
    const isParentPreviewTable = e.target.parentNode?.parentNode?.parentNode?.classList?.contains("previewTable");
    if (!isParentPreviewTable && idEmployeePreview) {
      setIdEmployeePreview(null);
    }
  };

  const selectedEmployeeTable = (e, idEmployee) => {
    e.stopPropagation();
    idEmployee === idEmployeePreview ? setIdEmployeePreview(null) : setIdEmployeePreview(idEmployee);
  };

  const autoFillDay = (index) => {
    dataMonth[index] = { ...dataMonth[index], ...autoFillValue };
    setDataMonth((dataMonth) => [...dataMonth]);
  };
  return (
    <>
      <table onClick={closePreview}>
        <caption>
          {currentMontName} {currentYear}
        </caption>
        <tr>
          <th>
            <div className="cellTab">
              <span>Сотрудники</span>
            </div>
          </th>
          {dataMonth.map((day, index) => (
            <th
              onDoubleClick={() => autoFillDay(index)}
              key={index}
              className={`${day.isCurrentDay && "current_day"} calendar_header ${
                (day.dayWeek === "суббота" || day.dayWeek === "воскресенье") && "weekendTableReport"
              }`}
            >
              <Tooltip title="двойное кли для авто заполнения">
                <div className="cellTab">
                  <li>{day.dayWeek}</li>
                  <li>{day.dayNumber}</li>
                </div>
              </Tooltip>
            </th>
          ))}
        </tr>

        {employees.map((employee, index) => (
          <tr className={`employeeReportCard ${employee.id === idEmployeePreview && "previewTable"}`} key={index}>
            <th onClick={(e) => selectedEmployeeTable(e, employee.id)}>
              <Tooltip title={`${employee.surname} ${employee.name} ${employee.lastName}`}>
                <div className="cellTab infoEmployeeReportCard">
                  <span>
                    {employee.surname} {employee.name}
                    {employee.lastName}{" "}
                  </span>
                </div>
              </Tooltip>
            </th>
            {dataMonth.map((day, jindex) => (
              <th
                key={jindex}
                className={`${day.isCurrentDay && "current_day"} cell_employee ${
                  (day.dayWeek === "суббота" || day.dayWeek === "воскресенье") && "weekendTableReport"
                }`}
              >
                <CellReportTable
                  isCurrentDay={day.isCurrentDay}
                  weekend={day.dayWeek === "суббота" || day.dayWeek === "воскресенье"}
                  isActiveCell={day.isActiveCell}
                  setModal={setModalOpen}
                  idEmployee={employee.id}
                  setDataSelectedEmployee={setDataSelectedEmployee}
                  indexDate={jindex}
                  valueDay={day[employee.id]}
                />
              </th>
            ))}
          </tr>
        ))}
      </table>

      <Modal open={modalOpen} onClose={() => setModalOpen(false)}>
        <div className="WindowsModal">
          <InputTableReport
            setModalOpen={setModalOpen}
            indexDate={dataSelectedEmployee.indexDate}
            dataEmployee={employees.find((el) => el.id === dataSelectedEmployee.idEmployee)}
            setDataMonth={setDataMonth}
            dataMonth={dataMonth}
          />
        </div>
      </Modal>
    </>
  );
}
