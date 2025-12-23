import { useState, useEffect, useContext, createContext } from "react";

import $axios from "../../config/axios";

import CardPerformer from "../../component/CardPerformer/CardPerformer";
import GoogleIcon from "../../component/additional/GoogleIcon/GoogleIcon";
import Loader from "../../component/additional/Loader/Loader";
import AddPerformer from "../../component/AddPerformer/AddPerformer";
import Alert from "../../component/additional/Alert/Alert";

import Modal from "@mui/material/Modal";

import "./Counterparty.css";

export const LoaderContext = createContext(null);

export default function Couterparty() {
  const [counterparty, setCounterparty] = useState([]);
  const [open, setOpen] = useState(false);
  const [loader, setLoader] = useState(true);
  const [alertDialog, setAlertDialog] = useState(false);
  const [idCandidateRemove, setIdCandidateRemove] = useState(null);

  useEffect(() => {
    $axios.get(`performer`).then((res) => {
      setCounterparty(res.data);
      setLoader(false);
    });
  }, []);

  const removePerformer = async (confirm) => {
    if (!confirm) return;
    setLoader(true);
    const result = await $axios.delete(`deletePerformer?id=${idCandidateRemove}`);
    setCounterparty(result.data);
    setLoader(false);
  };

  return (
    <LoaderContext.Provider value={setLoader}>
      <div className="box">
        <Loader opacity={loader} />

        {!loader && (
          <>
            <Alert
              open={alertDialog}
              setOpen={setAlertDialog}
              title={`Удалить контрагент?`}
              message={`это может повлиять на исполнение текущих заказов`}
              fn={removePerformer}
            />
            <div className="addPerformer">
              <span onClick={() => setOpen(true)}>
                Добавить
                <GoogleIcon icon={`add`} color={`#fedfaa`} />
              </span>
            </div>
            <hr />
            <div className="performers">
              {counterparty.map((performer, index) => {
                return (
                  <CardPerformer
                    performer={performer}
                    setCounterparty={setCounterparty}
                    key={index}
                    setAlertDialog={setAlertDialog}
                    setCandidateRemove={setIdCandidateRemove}
                  />
                );
              })}
            </div>

            <Modal open={open}>
              <div className="WindowsModal infoPerformer">
                <AddPerformer setCounterparty={setCounterparty} open={setOpen} />
              </div>
            </Modal>
          </>
        )}
      </div>
    </LoaderContext.Provider>
  );
}
