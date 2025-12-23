import { memo, useState, useMemo } from "react";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import Accordion from "@mui/material/Accordion";
import AccordionDetails from "@mui/material/AccordionDetails";
import AccordionSummary from "@mui/material/AccordionSummary";
import { FieldArray } from "formik";
import GoogleIcon from "../../additional/GoogleIcon/GoogleIcon";
import FormChangeColorMachine from "./FormChangeColorMachine";
import MemoTextInput from "./../../additional/MemoTextInput/MemoTextInput";
import ModalViewList from "../../ModalViewList/ModalViewList";

function FormTechnicalSpecification({ data, handleChange, value, error }) {
  const [openPreview, setOpenPreview] = useState(false);
  const viewParams = useMemo(() => data.params, [data]);
  if(!!handleChange){
    return (
      <div hidden={value !== `TechnicalSpecification`}>
        <ModalViewList
          open={openPreview}
          setOpen={setOpenPreview}
          data={viewParams}
          typeData={{ value: "value", description: "description" }}
        />
        <Accordion>
          <AccordionSummary expandIcon={<ExpandMoreIcon />}>Технические характеристики</AccordionSummary>
          <AccordionDetails>
            <FieldArray
              validateOnChange={false}
              name="technicalSpecification.params"
              render={(arrayHelpers) => (
                <div className="wrapperTechnicalSpecification">
                  {!!handleChange && (
                    <GoogleIcon
                      title={"добавить поле"}
                      icon={`add_box`}
                      color={`#32353b`}
                      onClick={() => {
                        arrayHelpers.insert(0, {
                          value: undefined,
                          description: undefined,
                          placeholderValue: "параметр",
                          placeholderDescription: `название параметра`,
                        });
                      }}
                    />
                  )}
                  <GoogleIcon
                    icon={`aspect_ratio`}
                    color={`#32353b`}
                    onClick={() => setOpenPreview(true)}
                    title={"открыть в большом окне"}
                  />
                  {data &&
                    data.params.map((el, index) => (
                      <div key={index} className="contentTechnicalSpecification">
                        <MemoTextInput
                          disabled={!!!handleChange}
                          error={!!error?.[index]?.description}
                          multiline={true}
                          value={el.description || ``}
                          placeholder={el.placeholderDescription}
                          onChange={handleChange}
                          name={`technicalSpecification.params.${index}.description`}
                        />
  
                        <MemoTextInput
                          disabled={!!!handleChange}
                          error={!!error?.[index]?.value}
                          label={error?.[index]?.value}
                          multiline={true}
                          value={el.value || ``}
                          placeholder={el.placeholderValue}
                          onChange={handleChange}
                          name={`technicalSpecification.params.${index}.value`}
                        />
                      </div>
                    ))}
                </div>
              )}
            />
          </AccordionDetails>
        </Accordion>
        <FormChangeColorMachine colors={data.colorsMachine} changeColor={handleChange} />
      </div>
    );
  }else{
    return (
      <div hidden={value !== `TechnicalSpecification`}>
        <ModalViewList
          open={openPreview}
          setOpen={setOpenPreview}
          data={viewParams}
          typeData={{ value: "value", description: "description" }}
        />
        <Accordion>
          <AccordionSummary expandIcon={<ExpandMoreIcon />}>Технические характеристики</AccordionSummary>
          <AccordionDetails>
          <div className="wrapperTechnicalSpecification">                  
                  <GoogleIcon
                    icon={`aspect_ratio`}
                    color={`#32353b`}
                    onClick={() => setOpenPreview(true)}
                    title={"открыть в большом окне"}
                  />
                  {data &&
                    data.params.map((el, index) => (
                      <div key={index} className="contentTechnicalSpecification">
                        <MemoTextInput
                          disabled={!!!handleChange}
                          error={!!error?.[index]?.description}
                          multiline={true}
                          value={el.description || ``}
                          placeholder={el.placeholderDescription}
                          onChange={handleChange}
                          name={`technicalSpecification.params.${index}.description`}
                        />
  
                        <MemoTextInput
                          disabled={!!!handleChange}
                          error={!!error?.[index]?.value}
                          label={error?.[index]?.value}
                          multiline={true}
                          value={el.value || ``}
                          placeholder={el.placeholderValue}
                          onChange={handleChange}
                          name={`technicalSpecification.params.${index}.value`}
                        />
                      </div>
                    ))}
                </div>
          </AccordionDetails>
        </Accordion>
        <FormChangeColorMachine colors={data.colorsMachine} changeColor={handleChange} disableInput={!!!handleChange} />
      </div>
    );
  }
  
}
export default memo(FormTechnicalSpecification);
