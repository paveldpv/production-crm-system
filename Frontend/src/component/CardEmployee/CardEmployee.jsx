import moment from "moment";
import { memo } from "react";
import { useMemo } from "react";
import { url } from "../../config/config";

import Tooltip from "@mui/material/Tooltip";
import GoogleIcon from "../additional/GoogleIcon/GoogleIcon";

import "./CardEmployee.css";

function CardEmployee({
  id,
  name,
  surname,
  lastName,
  phone,
  email,
  IDTelegram,
  jobTitle,
  photo,
  birthday,
  setAnchor,
  selected,
  setSelectedCard,
}) {
  const handlerOpenContextMenu = (e) => {
    setSelectedCard(id);
    setAnchor(e.currentTarget);
  };
  const validDateBirthday = useMemo(() => moment(birthday).format(`DD MM YYYY`), [birthday]);

  return (
    <div className={`wrapperCardEmployee ${selected == id && "selectedCard"}`}>
      <div className="titleCardEmployee">
        <div>
          <Tooltip title={jobTitle && jobTitle.description}>
            <span className="title">
              <GoogleIcon icon={jobTitle && jobTitle.icon} />
              {jobTitle && jobTitle.name}
            </span>
          </Tooltip>
          <GoogleIcon icon={"menu"} onClick={handlerOpenContextMenu} />
        </div>
      </div>
      <div className="photoCardEmployee">{photo ? <img src={url + photo} /> : <div className="NaNPhoto"></div>}</div>
      <div className="infoCardEmployee">
        <ul>
          <li>
            {surname} {name} {lastName}
          </li>
          <li>тел: {phone}</li>
          <li>{email && `email:${email}`}</li>
          {IDTelegram && <li> {`Telegram подключен`}</li>}
          {birthday && <li>{`дата рождения:  ${validDateBirthday}`}</li>}
        </ul>
      </div>
    </div>
  );
}
export default memo(CardEmployee);
