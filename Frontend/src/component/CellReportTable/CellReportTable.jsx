import { memo, useCallback } from "react";
import { Tooltip } from "@mui/material";

import "./CellReportTable.css";

function CellReportTable({
  isActiveCell = false,
  idEmployee,
  setModal,
  contDay = 0,
  setDataSelectedEmployee,
  indexDate,
  valueDay = { value: `0`, description: `часов` },
  weekend = false,
  isCurrentDay = false,
}) {
  const handlerClick = useCallback(() => {
    setModal(true);
    setDataSelectedEmployee({ idEmployee: idEmployee, indexDate: indexDate });
  }, []);

  if (isActiveCell) {
    return (
      <li>
        <Tooltip title={valueDay.description}>
          <button className={`activeCell cellReportTable ${weekend && "weekendTableReport "} ${isCurrentDay && 'current_day'}`} onClick={handlerClick}>
            {valueDay.value == 0 ? " " : valueDay.value}
          </button>
        </Tooltip>
      </li>
    );
  } else {
    return <li></li>;
  }
}

export default memo(CellReportTable);
