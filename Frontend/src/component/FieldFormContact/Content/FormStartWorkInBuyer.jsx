import { memo } from "react";
import { Checkbox } from "@mui/material";
import InputAdornment from "@mui/material/InputAdornment";
import { typesPayment } from "./FormPayment";
import MemoTextInput from "../../additional/MemoTextInput/MemoTextInput";

import MenuItem from "@mui/material/MenuItem";
function FormStartWorkInBuyer({ data, handleChange, value }) {
  return (
    <fieldset hidden={value !== "GeneralInfo"} className="startWorkInBuyer">
      <legend>Пусконаладочные работы </legend>
      <div className="wrapperStartWorkInBuyer">
        <div>
          <Checkbox name={`startWorkInBuyer.on`} checked={data.on} onChange={handleChange} />
          <span>наличе пуск наладки</span>
        </div>
        {data.on && (
          <div>
            <MemoTextInput            
              name={`startWorkInBuyer.payment.price`}
              placeholder="цена"
              value={data.payment.price || ``}
              InputProps={{
                startAdornment: <InputAdornment position="start">₽</InputAdornment>,
              }}
              onChange={handleChange}
            />
            <MemoTextInput
              select              
              onChange={handleChange}
              name={`startWorkInBuyer.payment.selectType`}
              value={data.payment.selectType}
            >
              {typesPayment.map((el, index) => (
                <MenuItem key={index} value={el.value}>
                  {el.placeholder}
                </MenuItem>
              ))}
            </MemoTextInput>
          </div>
        )}
      </div>
    </fieldset>
  );
}
export default memo(FormStartWorkInBuyer);
