import { useState, memo, useCallback } from "react";
import "./ListDataEmployeeCalendar.css";
export default function CellCalendarBirthday({ dataEmployee = [], hidden }) {

  if(dataEmployee.length!==0){
    return (
      <div
        style={hidden ? { display: "none" } : { display: "block" }}
        className="ListDataEmployeeCalendar"
      >
        { 
          dataEmployee.map((employee, index) => (
            <ul key={index}>
              <li>{employee.name}</li>
              <li>{employee?.surname}</li>
              <li>{employee?.lastName}</li>
            </ul>
          ))}
      </div>
    );
  }
  else{
    return(<></>)
  }
  
}
