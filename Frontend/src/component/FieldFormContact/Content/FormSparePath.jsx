import { memo, useState } from "react";
import { FieldArray } from "formik";
import GoogleIcon from "../../additional/GoogleIcon/GoogleIcon";
import MemoTextInput from "../../additional/MemoTextInput/MemoTextInput";
import ModalViewList from "../../ModalViewList/ModalViewList";

function FormSparePath({ data, handleChange, value, error}) {
  const [openPreview, setOpenPreview] = useState(false);
  if (!!handleChange) {
    return (
      <fieldset hidden={value !== `SparePath`}>
        <ModalViewList data={data} open={openPreview} setOpen={setOpenPreview} />
        <legend>ЗИП</legend>
        <FieldArray
          validateOnChange={false}
          name={`sparePath`}
          render={(arrayHelpers) => (
            <div className="wrapperSparePath">
              <div>
                {!!handleChange && (
                  <GoogleIcon
                    icon={`add_box`}
                    onClick={() => arrayHelpers.insert(0, { amount: ``, description: ``, performer: "" })}
                  />
                )}
                <GoogleIcon
                  icon={`aspect_ratio`}
                  title={"открыть в большом окне"}
                  onClick={() => setOpenPreview(true)}
                />
              </div>
              {data.map((el, index) => {
                return (
                  <div key={index} className="sparePathInfo">
                    <MemoTextInput
                      disabled={!!!handleChange}
                      name={`sparePath.${index}.description`}
                      placeholder="описание/деталь"
                      value={el.description || ``}
                      onChange={handleChange}
                      multiline={true}
                    />
                    <MemoTextInput
                      disabled={!!!handleChange}
                      error={!!error?.[index]}
                      label={error?.[index]?.amount}
                      name={`sparePath.${index}.amount`}
                      placeholder="количество"
                      value={el.amount || ``}
                      onChange={handleChange}
                      multiline={true}
                    />

                    {!!handleChange && (
                      <div onClick={() => arrayHelpers.remove(index)}>
                        <GoogleIcon icon={`delete_forever`} />
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          )}
        />
      </fieldset>
    );
  } else {
    return (
      <fieldset hidden={value !== `SparePath`}>
        <ModalViewList data={data} open={openPreview} setOpen={setOpenPreview} />
        <legend>ЗИП</legend>
        <div>
          <div className="wrapperSparePath">
            <div>
              <GoogleIcon icon={`aspect_ratio`} title={"открыть в большом окне"} onClick={() => setOpenPreview(true)} />
            </div>
            {data.map((el, index) => {
              return (
                <div key={index} className="sparePathInfo">
                  <MemoTextInput
                    disabled={!!!handleChange}
                    name={`sparePath.${index}.description`}
                    placeholder="описание/деталь"
                    value={el.description || ``}
                    onChange={handleChange}
                    multiline={true}
                  />
                  <MemoTextInput
                    disabled={!!!handleChange}
                    error={!!error?.[index]}
                    label={error?.[index]?.amount}
                    name={`sparePath.${index}.amount`}
                    placeholder="количество"
                    value={el.amount || ``}
                    onChange={handleChange}
                    multiline={true}
                  />
                </div>
              );
            })}
          </div>
        </div>
      </fieldset>
    );
  }
}
export default memo(FormSparePath);
