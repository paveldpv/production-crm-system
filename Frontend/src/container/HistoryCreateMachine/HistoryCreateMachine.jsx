import { useState, useEffect, createContext } from "react";
import $axios from "../../config/axios";
import Loader from "../../component/additional/Loader/Loader";
import ListHistoryContract from "../../component/ListHistoryContract/ListHistoryContract";
import FilterHistoryContract from "../../component/FilterHistoryContract/FilterHistoryContract";
import NavPanelHistoryContract from "../../component/NavPanelHistoryContract/NavPanelHistoryContract";
import Alert from "./../../component/additional/Alert/Alert";
import ViewFullInformationHistoryContract from "../../component/ViewFullInformationHistoryContract/ViewFullInformationHistoryContract";
import { Modal } from "@mui/material";

//create Context
export const contextSetData = createContext(null);
//create Context

export default function HistoryCreateMachine() {
  const [dataHistoryMachine, setDataHistoryMachine] = useState();
  const [loader, setLoader] = useState(true);
  const [openAlert, setOpenAlert] = useState(false);
  const [selectedHistoryContract, setSelectHistoryContract] = useState(null);
  const [openFullInformation, setOpenFullInformation] = useState(false);

  useEffect(() => {
    $axios
      .post("historycontract/gethistory")
      .then((res) => {
        setDataHistoryMachine(res.data);
        setLoader(false);
      })
      .catch((err) => alert(`произошла ошибка`));
  }, []);

  const removeDataHistoryOrder = async (success) => {
    if (!success) return;
    setLoader(true);
    const response = await $axios.post("historycontract/remove", { id: selectedHistoryContract });
    if (response.data) {
      const { startScope, endScope } = dataHistoryMachine.viewContract;
      const dataUpdate = await $axios.post("historycontract/gethistory", { startScope, endScope });
      setDataHistoryMachine(dataUpdate.data);
      setLoader(false);
    } else {
      alert("ошибка удаления ");
      setLoader(false);
    }
  };
  return (
    <>
      <contextSetData.Provider
        value={{
          setDataHistoryMachine: setDataHistoryMachine,
          setLoader: setLoader,
          setOpenAlert: setOpenAlert,
          setSelectHistoryContract: setSelectHistoryContract,
          setOpenFullInformation: setOpenFullInformation,
        }}
      >
        {loader ? (
          <Loader opacity={loader} />
        ) : (
          <div>
            {dataHistoryMachine.data.length !== 0 ? (
              <>
                <Alert
                  open={openAlert}
                  setOpen={setOpenAlert}
                  fn={removeDataHistoryOrder}
                  title={"Удалить ? "}
                  message={`вы действительно хотите безвозвратно удалить все данные по этому контракту`}
                />
                <FilterHistoryContract />
                <ListHistoryContract data={dataHistoryMachine.data} />
                <NavPanelHistoryContract
                  viewContract={dataHistoryMachine.viewContract}
                  allCountContract={dataHistoryMachine.allCountContract}
                />
              </>
            ) : (
              <h3>Нет Данных</h3>
            )}
          </div>
        )}
      </contextSetData.Provider>

      
      <Modal open={openFullInformation} onClose={() => setOpenFullInformation(false)}>
        <div className="WindowsModal">
          <ViewFullInformationHistoryContract idContract={selectedHistoryContract} />
        </div>
      </Modal>
    </>
  );
}
