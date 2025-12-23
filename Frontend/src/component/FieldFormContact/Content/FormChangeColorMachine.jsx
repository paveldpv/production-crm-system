import { Stage, Layer } from "react-konva";
import LayoutMachine from "../../LayoutMachine/LayoutMachine";
import MemoTextInput from "../../additional/MemoTextInput/MemoTextInput";
import InputAdornment from "@mui/material/InputAdornment";

import { TryConvertToHex } from "./../../../function/TryConvertToHex";

export default function FormChangeColorMachine({ colors, changeColor }) {
  const colorMachine = (colors) => {
    let color = {};
    colors?.forEach((el) => {
      color[el.typeUnit] = TryConvertToHex(el.color);
    });
    return color;
  };

  return (
    <fieldset className="FormChangeColors">
      <legend>Цвет</legend>
      <div className="FormLayoutMachine">
        <Stage width={400} height={250}>
          <Layer>
            <LayoutMachine
              descriptionMachine={` `}
              colors={colorMachine(colors)}
              x={60}
              y={125}
              width={250}
              height={100}
              isDragging={false}
              draggable={false}
            />
          </Layer>
        </Stage>
      </div>
      <ul className="FieldsChangeColor">
        {colors?.map((el, index) => (
          <li key={index}>
            <MemoTextInput
              disabled={!!!changeColor}
              name={`technicalSpecification.colorsMachine.${index}.color`}
              onChange={changeColor}
              value={el.color}
              size="small"
              InputProps={{
                startAdornment: <InputAdornment position="start">RAL</InputAdornment>,
              }}
            />
            <span>{el.description}</span>
          </li>
        ))}
      </ul>
    </fieldset>
  );
}
