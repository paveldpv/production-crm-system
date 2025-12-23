import { useState, useEffect, useLayoutEffect } from "react";
import { useParams } from "react-router-dom";
import moment from "moment";
import "moment/locale/ru";
import $axios from "./../../config/axios";
import TableReportCard from "../../component/TableReportCard/TableReportCard";
import Alert from "./../../component/additional/Alert/Alert";
import Loader from "./../../component/additional/Loader/Loader";
import PanelRulesTableReport from "./PanelRulesTableReport/PanelRulesTableReport";
import axios from "axios";
import "./ReportCard.css";
import { generateListDate } from "./function/generateListDate";

export default function ReportCard() {
  const [month, year] = useParams().date.split(`-`);

  const [currentMontName, setCurrentMontName] = useState();
  const [dataMonth, setDataMonth] = useState([{ dayWeek: "", dayNumber: "", isCurrentDay: false }]);

  const [loader, setLoader] = useState(true);
  const [employees, setEmployees] = useState([]);
  const [alertOpen, setAlert] = useState(false);
  const [dataAlert, setDataAlert] = useState({ title: "", message: "" });
  // console.log(localStorage.getItem('dataMonth'));
  useEffect(() => {
    setCurrentMontName(moment(`${month}-${year}`, "M-Y").format("MMMM"));
    let dataCalendar = false;
    const currentDate = {
      month,
      year,
    };
    axios
      .all([$axios.post("employee/getallemployees"), $axios.post("reporttable/getbydate", currentDate)])
      .then((res) => {
        console.log();
        setEmployees(res[0].data);
        if (res[1].data.dataMonth) {
          dataCalendar = true;
          setDataMonth(generateListDate(year, month, res[1].data.dataMonth));
        }
      });

    if (!dataCalendar) {
      setDataMonth(generateListDate(year, month));
      setLoader(false);
    }

    //либо с сервера данные получаем или генерируем их тут
  }, [month, year]);

  return (
    <div className="box">
      {loader ? (
        <Loader opacity={loader} />
      ) : (
        <>
          <TableReportCard
            currentMontName={currentMontName}
            dataMonth={dataMonth}
            employees={employees}
            setDataMonth={setDataMonth}
            currentYear={year}
          />
          <PanelRulesTableReport
            setAlert={setAlert}
            setDataAlert={setDataAlert}
            currentDate={{ month, year }}
            dataMonth={dataMonth}
            setLoader={setLoader}
          />
          <Alert setOpen={setAlert} open={alertOpen} title={dataAlert.title} message={dataAlert.message} />
        </>
      )}
    </div>
  );
}
