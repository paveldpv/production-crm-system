import { memo } from "react";
import { FieldArray } from "formik";
import MenuItem from "@mui/material/MenuItem";
import GoogleIcon from "../../additional/GoogleIcon/GoogleIcon";
import MemoTextInput from "../../additional/MemoTextInput/MemoTextInput";

function FormPerformerStaff({ allEmployee, handleChange, data, value }) {
  
  if (!!handleChange) {
    return (
      <fieldset hidden={value !== `PerformerStaff`}>
        <legend>Исполниетели</legend>
        <div>
          <FieldArray
            validateOnChange={false}
            name={`performingStaff`}
            render={(arrayHelpers) => (
              <div>
                <div onClick={() => arrayHelpers.insert(0)}>
                  <GoogleIcon icon={`add_box`} />
                </div>
                {data.map((el, index) => {
                  return (
                    <div key={index} className="contentPerformerStaff">
                      <MemoTextInput
                        select={true}
                        value={el || ``}
                        onChange={handleChange}
                        name={`performingStaff.${index}`}
                      >
                        {allEmployee.map((employee, index) => (
                          <MenuItem value={employee.id} key={employee.id} disabled={data.includes(employee.id)}>
                            <div>
                              {`${employee.surname} ${employee.name} ${employee.lastName && employee.lastName}`}
                              <GoogleIcon
                                icon={employee.jobTitle.icon}
                                color={`#32353b`}
                                title={employee.jobTitle.name}
                              />
                            </div>
                          </MenuItem>
                        ))}
                      </MemoTextInput>
                      <div onClick={() => arrayHelpers.remove(index)}>
                        <GoogleIcon icon={`delete_forever`} />
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          />
        </div>
      </fieldset>
    );
  } else {
    return (
      <fieldset hidden={value !== `PerformerStaff`}>
        <legend>Исполниетели</legend>
        <div>
          <div>
            {data.map((dataEmployee, index) => (
              <div key={index} className="contentPerformerStaff">
                <div>
                  {`${dataEmployee.surname} ${dataEmployee.name} ${dataEmployee.lastName && dataEmployee.lastName}`}
                </div>
              </div>
            ))}
          </div>
        </div>
      </fieldset>
    );
  }
}
export default memo(FormPerformerStaff);
