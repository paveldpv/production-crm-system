import { memo } from "react";
import Accordion from "@mui/material/Accordion";
import AccordionDetails from "@mui/material/AccordionDetails";
import AccordionSummary from "@mui/material/AccordionSummary";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import MemoTextInput from "../../additional/MemoTextInput/MemoTextInput";

function FormDataRequisite({ title, data, handleChange, pathSave, value }) {
  return (
    <Accordion hidden={value !== `Requisite`}>
      <AccordionSummary expandIcon={<ExpandMoreIcon />}>{title}</AccordionSummary>
      <AccordionDetails>
        <div className="contentRequisite">
          {data.map((el, index) => (
            <MemoTextInput
              disabled={!!!handleChange}
              name={`${pathSave}.${index}.value`}
              onChange={handleChange}
              placeholder={el.placeholder}
              value={el.value || ``}
              key={index}
              size="small"
              style={{ width: 400 }}
              multiline={true}
              label={el.placeholder}
            />
          ))}
        </div>
      </AccordionDetails>
    </Accordion>
  );
}
export default memo(FormDataRequisite);
