import React from "react";

import MenuItem from "@mui/material/MenuItem";
import Select from "@mui/material/Select";
import { TextField } from "@mui/material";
import Autocomplete from '@mui/material/Autocomplete';

export default function EditPositionPrice({
  changeMachine,  
  catalogMachine,
  machine,
  unit,
  catalogUnit, 
  disabled,
  initialName,
  setInitialName,
  changeUnit,
  drawings,currentDrawing,
  setCurrentDrawing
}) {
  

  return (
    <div className="infoPrice">
      <div className="infoContainer">
        <span>Станок:</span>
        <span className="itemInfo">
          <Select sx={{ maxWidth: 230 }} value={machine} onChange={changeMachine}>
            {catalogMachine.map((catalog, index) => (
              <MenuItem key={index} value={catalog.name}>
                {catalog.name}
              </MenuItem>
            ))}
          </Select>
        </span>
      </div>
      <div className="infoContainer">
        <span>Узел :</span>
        <span className="itemInfo">
          <Select
            disabled={disabled}
            value={unit}
            onChange={changeUnit}
            sx={{ maxWidth: 230 }} 
          >
            {catalogUnit.map((catalog, index) => (
              <MenuItem key={index} value={catalog.name.replace(`Каталог`, ``)} >
                {catalog.name.replace(`Каталог`, ` `)}
              </MenuItem>
            ))}
          </Select>
        </span>
      </div>
      <div className="infoContainer">
        {!disabled ? (
          <>
            <span>Выбор чертежа</span>
             <span className="itemInfo">
              <Autocomplete
              value={currentDrawing}
              onChange={(e,n)=>setCurrentDrawing(n)}
              options={drawings.map(drawing=>drawing.name)}
              sx={{ maxWidth: 450 }} 
              renderInput={(file)=><TextField {...file} name="чертежи"  />}/>
            </span>
          </>
        ) : (
          <>
            <span>имя\значение</span>
            <span className="itemInfo">
              <TextField
                value={initialName || ``}
                multiline={true}
                onChange={(e) => setInitialName(e.target.value)}
              />
            </span>
          </>
        )}
      </div>
    </div>
  );
}
