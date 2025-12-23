import { useContext, useMemo } from "react";
import { contextSetData } from "../../container/HistoryCreateMachine/HistoryCreateMachine";
import GoogleIcon from "./../additional/GoogleIcon/GoogleIcon";
import $axios from "../../config/axios";

import "./NavPanelHistoryContract.css";

export default function NavPanelHistoryContract({ allCountContract, viewContract }) {
  const { setLoader, setDataHistoryMachine } = useContext(contextSetData);

  const prevContracts = async () => {
    try {
      setLoader(true);
      const updateContract = await $axios.post("historycontract/gethistory", {
        startScope: viewContract.startScope - 10,
        endScope: viewContract.endScope - 10,
      });
      setDataHistoryMachine(updateContract.data);

      setLoader(false);
      window.scrollTo(0, 0);
    } catch (error) {
      alert(`произошла ошибка запроса данных`);
    }
  };
  const nextContracts = async () => {
    console.log(viewContract);
    try {
      setLoader(true);
      const updateContract = await $axios.post("historycontract/gethistory", {
        startScope: viewContract.startScope + 10,
        endScope: viewContract.endScope + 10,
      });
      console.log(updateContract.data);
      setDataHistoryMachine(updateContract.data);

      setLoader(false);
      window.scrollTo(0, 0);
    } catch (error) {
      alert(`произошла ошибка запроса данных`);
    }
  };
  const countPage = useMemo(() => {
    return {
      currentPage: Math.ceil(viewContract.endScope / 10),
      allPAge: Math.round(allCountContract / 10),
    };
  }, []);

  return (
    <div className="NavPanelHistoryContract">
      <span className={viewContract.startScope == 0 ? `hidden` : ``} onClick={prevContracts}>
        <GoogleIcon icon={`arrow_back`} />
        Назад
      </span>
      <span>
        показано {countPage.currentPage}... {countPage.allPAge}
      </span>
      <span className={countPage.allPAge <= countPage.currentPage ? `hidden` : ``}>
        Вперед
        <GoogleIcon icon={`arrow_forward`} onClick={nextContracts} />
      </span>
    </div>
  );
}
