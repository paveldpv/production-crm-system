import { memo } from "react";
import TextField from "@mui/material/TextField";
function MemoTextInput({
  variant = "outlined",
  onChange,
  value,
  name,
  placeholder,
  size,
  style,
  multiline,
  label,
  error,
  select = false,
  children,
  InputProps,
  type,
  disabled = false,
  
}) {
  return (
    <TextField
      
      disabled={disabled}
      type={type}
      variant={variant}
      onChange={onChange}
      value={value}
      name={name}
      placeholder={placeholder}
      size={size}
      style={style}
      multiline={multiline}
      label={label}
      error={error}
      select={select}
      InputProps={InputProps}
    >
      {children && children}
    </TextField>
  );
}
export default memo(MemoTextInput);
