import { useMemo, useState } from "react";
import $axios from "../../config/axios";
import moment from "moment";

import CardEmployee from "../CardEmployee/CardEmployee";
import ContextMenu from "../additional/ContextMenu/ContextMenu";
import GoogleIcon from "../additional/GoogleIcon/GoogleIcon";

import { NavLink } from "react-router-dom";

import "./ListEmployee.css";

export default function ListEmployee({ setModalOpen, employees, setOpenJobTitle, setEmployees, setRedactEmployeeID }) {
  const [anchorEL, setAnchor] = useState(null);
  const [selectedCard, setSelectedCard] = useState(``);

  const openContextMenu = useMemo(() => !!anchorEL, [anchorEL]);

  const redaction = async (id) => {
    setRedactEmployeeID(selectedCard);
    setModalOpen(true);
  };
  const remove = async (id) => {
    if (!id) return;
    const result = await $axios.post("employee/removeemployee", {
      id: selectedCard,
    });
    if (result.data == `ok`) {
      const updateEmployees = await $axios.post("employee/getallemployees");
      setSelectedCard(null);
      setAnchor(null);
      console.log(updateEmployees.data);
      setEmployees(updateEmployees.data);
    }
  };
  const dataMenu = [
    { title: `изменить`, function: redaction },
    { title: `удалить`, function: remove },
  ];
  return (
    <>
      <div className="listEmployeeSetting">
        <GoogleIcon
          title={`добавить нового сотрудника`}
          icon={`group_add`}
          onClick={() => {
            setModalOpen(true);
            setRedactEmployeeID(null);
          }}
        />
        <GoogleIcon
          title={"изменения/добовление должностей "}
          icon={`settings`}
          onClick={() => setOpenJobTitle(true)}
        />
        <NavLink to={`/ProductManager/reportCard/${moment().format("MM-Y")}`}>
          <GoogleIcon title={"Табель"} icon={`calendar_month`} />
        </NavLink>
      </div>
      <div className="listEmployee">
        {employees.map((employee) => (
          <CardEmployee
            id={employee.id}
            setAnchor={setAnchor}
            name={employee.name}
            jobTitle={employee.jobTitle}
            surname={employee.surname}
            key={employee.id}
            lastName={employee.lastName}
            phone={employee.phone}
            email={employee.email}
            IDTelegram={employee.IDTelegram}
            photo={employee.photo}
            birthday={employee.birthday}
            selected={selectedCard}
            setSelectedCard={setSelectedCard}
          />
        ))}
      </div>
      <ContextMenu
        openMenu={openContextMenu}
        titles={dataMenu}
        anchorEl={anchorEL}
        closeMenu={setAnchor}
        setSelectedCard={setSelectedCard}
      />
    </>
  );
}
