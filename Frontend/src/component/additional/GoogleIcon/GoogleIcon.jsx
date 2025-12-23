import React from "react";
import { Tooltip } from "@mui/material";

import "./GoogleIcon.css";

export default function GoogleIcon({ color, toltip, data, icon, onClick, title }) {
  if (title) {
    return (
      <Tooltip title={title}>
        <span
          className={!color || color == `#c62828` ? `material-icons` : `material-icons toltipWhite`}
          onClick={onClick && onClick}
          datatoltip={toltip || ``}
          data={data ? data : ``}
          style={{ color: `${color}` }}
        >
          {icon}
        </span>
      </Tooltip>
    );
  }
  return (
    <span
      className={!color || color == `#c62828` ? `material-icons` : `material-icons toltipWhite`}
      onClick={onClick && onClick}
      datatoltip={toltip || ``}
      data={data ? data : ``}
      style={{ color: `${color}` }}
    >
      {icon}
    </span>
  );
}
