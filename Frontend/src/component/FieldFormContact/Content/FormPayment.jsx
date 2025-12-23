
import MemoTextInput from "../../additional/MemoTextInput/MemoTextInput";
import { memo } from "react";
import InputAdornment from "@mui/material/InputAdornment";
import MenuItem from "@mui/material/MenuItem";
export const typesPayment = [
  { value: `VAT`, placeholder: ` с НДС`, name: `VAT` },
  { value: `noVAT`, placeholder: ` без НДС`, name: `noVAT` },
  { value: `cash`, placeholder: ` бартер`, name: `cash` },
];

function FormPayment({ handleChange, data, pathSaveType, pathSaveValue, error }) {
  return (
    <fieldset className="paymentInfo">
      <legend>Цена</legend>
      <MemoTextInput select={true} onChange={handleChange} name={pathSaveType} value={data.selectType}>
        {typesPayment.map((el, index) => (
          <MenuItem key={index} value={el.value}>
            {el.placeholder}
          </MenuItem>
        ))}
      </MemoTextInput>

      <MemoTextInput
        InputProps={{
          startAdornment: <InputAdornment position="start">₽</InputAdornment>,
        }}
        error={!!error}
        label={error?.value}
        name={pathSaveValue}
        onChange={handleChange}
        placeholder="Цена"
        value={data.value || ``}
      />
    </fieldset>
  );
}
export default memo(FormPayment);
