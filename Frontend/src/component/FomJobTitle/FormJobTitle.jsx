import GoogleIcon from "../additional/GoogleIcon/GoogleIcon";
import SelectorListIcon from "../SelectorListIcon/SelectorListIcon";
import { useRef, useState } from "react";
import { TextField } from "@mui/material";
import { Tooltip } from "@mui/material";

import "./FormJobTitle.css";
export default function FormJobTitle({
  id,
  name,
  description,
  submit,
  remove,
  closeFrom,
  isNewForm = false,
  currentIcon,
  useful=false
}) {
  const [error, setError] = useState(false);
  const [icon,setIcon]=useState(currentIcon || `settings`)
  const descriptionRef = useRef(null);
  const titleRef = useRef(null);

  const handlerClick = () => {
    const newTitle = titleRef.current.value;
    if (!newTitle) {
      setError(true);
      setTimeout(() => {
        setError(false);
      }, 1000);
      return;
    } else {
      const newDescription = descriptionRef.current.value || ``;
      submit(newTitle, newDescription, id,icon);
    }
  };

  return (
    <div className="JobTitle">
      <div className="wrapperJobTitle">
        <div className="controlPanel">
          {(!isNewForm && !useful) &&  (
            <GoogleIcon icon={"delete"} onClick={() => remove(id)} />
          )}
          {isNewForm && <GoogleIcon icon={"close"} onClick={closeFrom} />}
        </div>
        <div className="formJobTitle">
          <Tooltip
            title={`максимальная длина 20 символов`}
            placement="right-end"
          >
            <TextField
              error={error}
              inputRef={titleRef}
              size="small"
              autoComplete="off"
              placeholder="название"
              defaultValue={name}
              multiline={true}
              inputProps={{ maxLength: 19 }}
            />
          </Tooltip>
          <Tooltip
            title={`максимальная длина 40 символов`}
            placement="right-end"
          >
            <TextField
              inputRef={descriptionRef}
              size="small"
              autoComplete="off"
              placeholder="обязаности"
              defaultValue={description}
              multiline={true}
              inputProps={{ maxLength: 50}}
            />
          </Tooltip>
        </div>
        <div className="controlPanel">
          <GoogleIcon icon={"done"} onClick={handlerClick} />
          <SelectorListIcon  setIcon={setIcon} icon={currentIcon} />
        </div>
      </div>
    </div>
  );
}
