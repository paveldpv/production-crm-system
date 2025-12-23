import { NavLink } from "react-router-dom";
import $axios from "../../../config/axios";
import moment from "moment";
import { useMemo, memo } from "react";
import "./PanelRulesTableReport.css";
import GoogleIcon from "../../../component/additional/GoogleIcon/GoogleIcon";

function PanelRulesTableReport({ currentDate, dataMonth, setAlert, setLoader, setDataAlert }) {
  const nextAndPrevDate = useMemo(() => {
    const { month, year } = currentDate;
    const baseURl = "/ProductManager/reportCard/";
    const relativeDate = moment(`${month}-${year}`, "M-Y");
    const [monthPrev, yearPrev] = relativeDate.subtract(1, "month").format("M-Y").split(`-`);
    const [monthNext, yearNext] = relativeDate.add(2, "month").format("M-Y").split(`-`);

    const linkPrev = `${baseURl}${+monthPrev < 10 ? `0${monthPrev}` : `${monthPrev}`}-${yearPrev}`;
    const linkNextDate = `${baseURl}${+monthNext < 10 ? `0${monthNext}` : `${monthNext}`}-${yearNext}`;

    return {
      linkNextDate,
      linkPrev,
    };
  }, [currentDate]);

  const submitReportCard = async () => {
    setLoader(true);
    const response = await $axios.post("reporttable/update", { dataMonth, currentDate });
    setDataAlert({ title: "Табель", message: response.data.message });
    setLoader(false);
    setAlert(true);
  };
  
  return (
    <div className="PanelRulesReport">
      <NavLink className="NavPageReportTable " to={nextAndPrevDate.linkPrev}>
        <GoogleIcon icon={`arrow_back_ios `} />
        Предыдущий месяц
      </NavLink>
      <div className="Button" onClick={submitReportCard}>
        Сохранить
      </div>
      <NavLink className="NavPageReportTable" to={nextAndPrevDate.linkNextDate}>
        Следующий месяц
        <GoogleIcon icon={`arrow_forward_ios`} />
      </NavLink>
    </div>
  );
}
export default memo(PanelRulesTableReport);
