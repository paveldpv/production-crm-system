import { useMemo, memo } from "react";
import moment from "moment";
import { Tooltip } from "@mui/material";
import GoogleIcon from "./../../../additional/GoogleIcon/GoogleIcon";
import { Stage, Layer } from "react-konva";
import "./ItemDataContractForDashBoard.css";
import Machine from "../../../LayoutMachine/Machine/Machine";

function ItemDataContractForDashBoard({ data, dataProgress }) {
  const dateContract = useMemo(() => {
    return {
      start: moment(data.dateContract[0].value).format("ll"),
      end: moment(data.dateContract[1].value).format("ll"),
    };
  }, []);

  const colorsMachine = useMemo(() => {
    const _colors = data.technicalSpecification.colorsMachine;
    const colorsToMachine = {};
    _colors.forEach((color) => {
      colorsToMachine[color.typeUnit] = color.hexColor;
    });

    return colorsToMachine;
  }, []);
  
  const { interest, passedDays, allDaysContract } = dataProgress;
  const infoDateContract = useMemo(
    () => ({
      passedInfo: `прошло : ${passedDays} дн.`,
      allDaysInfo: `всего дней на исполнение : ${allDaysContract} дн.`,
    }),
    []
  );
  return (
    <div
      className={`itemDataContractForDashBoard ${interest - 10 >= 90 && "alertContract"}`}
      style={{ background: `linear-gradient(to right, #fedfaa  50%, transparent ${interest}%)` }}
    >
      <div className="infoContractDashBoard">
        <Stage width={100} height={75} x={15} y={15}>
          <Layer>
            <Machine width={80} height={30} colors={colorsMachine} />
          </Layer>
        </Stage>

        <ul>
          {data.service.map((params, index) => (
            <li key={index}>
              {params.placeholder} : {params.value}
            </li>
          ))}
        </ul>
      </div>
      <div className="dateContractFroDashBoard">
        <span>
          <GoogleIcon
            title={infoDateContract.allDaysInfo}
            icon={"hourglass_top"}
            color={interest - 10 >= 90 ? "#d32f2f" : ""}
          />
          {dateContract.start}
        </span>

        <span>
          {dateContract.end}
          <GoogleIcon
            title={infoDateContract.passedInfo}
            icon={"hourglass_bottom"}
            color={interest - 10 >= 90 ? "#d32f2f" : ""}
          />
        </span>
      </div>
    </div>
  );
}
export default memo(ItemDataContractForDashBoard);
