import { Modal } from "@mui/material";
import { useEffect, useState } from "react";
import $axios from "../../config/axios";

import FormEmployee from "../../component/FormEmployee/FormEmployee";
import ListEmployee from "../../component/ListEmployee/ListEmployee";
import Loader from "../../component/additional/Loader/Loader";

import JobTitle from "./../../component/JobTitle/JobTitle";
import Alert from "./../../component/additional/Alert/Alert";
import "./GroupAssembly.css";

export default function GroupAssembly() {
  const [modalOpen, setModalOpen] = useState(false);
  const [redactEmployeeID, setRedactEmployeeID] = useState(null);
  const [loader, setLoader] = useState(true);
  const [employees, setEmployees] = useState([]);
  const [openJobTitle, setOpenJobTitle] = useState(false);
  const [openAlert, setOpenAlert] = useState(false);
  useEffect(() => {
     $axios.post(`employee/getallemployees`).then((res) => setEmployees(res.data));
    setLoader(false);
  }, []);

  return (
    <>
      <Alert
        open={openAlert}
        setOpen={setOpenAlert}
        title={`отказано`}
        message={`должность занята кем то из сотрудников `}
      />
      <Loader opacity={loader} />
      {!loader && (
        <>
          {openJobTitle ? (
            <JobTitle setOpenAlert={setOpenAlert} closeSetting={setOpenJobTitle} setLoader={setLoader} />
          ) : (
            <ListEmployee
              setModalOpen={setModalOpen}
              employees={employees}
              setOpenJobTitle={setOpenJobTitle}
              setEmployees={setEmployees}
              setRedactEmployeeID={setRedactEmployeeID}
            />
          )}

          <Modal open={modalOpen} onClose={() => setModalOpen(false)}>
            <div className="WindowsModal">
              <FormEmployee
                setModalOpen={setModalOpen}
                redactEmployeeID={redactEmployeeID}
                setEmployees={setEmployees}
                setRedactEmployeeID={setRedactEmployeeID}
              />
            </div>
          </Modal>
        </>
      )}
    </>
  );
}
