import { memo } from "react";

import MemoTextInput from "../../additional/MemoTextInput/MemoTextInput";
function FormGeneralInfo({ data, handleChange, value, error }) {
  
  return (
    <fieldset hidden={value !== "GeneralInfo"} className="generalInfo">
      <legend>Общее</legend>
      <div className={data.length % 2 === 0 ? "containerGeneralInfoOdd" : "containerGeneralInfo"}>
        {data.map((el, index) => (
          <div key={index}>
            <span>{el.placeholder}</span>
            <MemoTextInput
              InputProps={{
                inputProps: {
                    style: { textAlign: "center" },
                }
            }}
              disabled={!!!handleChange}
              error={!!error?.[index]}
              label={error?.[index]?.value}
              value={el.value || ``}
              placeholder={el.placeholder}
              onChange={handleChange}
              name={`service.${index}.value`}
            />
          </div>
        ))}
      </div>
    </fieldset>
  );
}
export default memo(FormGeneralInfo);
