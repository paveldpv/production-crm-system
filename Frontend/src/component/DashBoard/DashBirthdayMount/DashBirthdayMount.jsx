import { useEffect, useState, memo, useCallback } from "react";
import moment from "moment";
import $axios from "../../../config/axios";
import WrapperItemDashBoard from "../../../container/WrapperItemDashBoard/WrapperItemDashBoard";
import MiniLoader from "../../additional/MiniLoader/MiniLoader";
import GoogleIcon from "../../additional/GoogleIcon/GoogleIcon";
import ListDataEmployeeCalendar from "./ListDataEmployeeCalendar/ListDataEmployeeCalendar";

import { generateListDate } from "../../../pages/ReportCard/function/generateListDate";

import "./DashBirthdayMount.css";

const dayWeek = [
  { abbreviation: "Пн", fullName: "понедельник" },
  { abbreviation: "Вт", fullName: "вторник" },
  { abbreviation: "Ср", fullName: "среда" },
  { abbreviation: "Чт", fullName: "четверг" },
  { abbreviation: "Пт", fullName: "пятница" },
  { abbreviation: "Сб", fullName: "суббота" },
  { abbreviation: "Вс", fullName: "воскресенье" },
];

function DashBirthdayMonth() {
  const [loader, setLoader] = useState(true);
  const [currentMonth, setCurrentMonth] = useState(``);
  const [calendar, setCalendar] = useState([]);
  const [listBirthdayEmployee, setListBirthdayEmployee] = useState({ hidden: true, data: [] });

  useEffect(() => {
    const currentMoment = moment();
    

    const [year, month] = currentMoment.format("YYYY-MM").split("-");

    

    $axios
      .get(`employee/getbirthday?numberMonth=${moment().month()}`)
      .then((res) => {
        
        let dataCalendar = generateListDate(year, month).map((item) => ({ ...item, birthday: [] }));

        res.data.forEach((item, index) => {
          const numberDayBirthday = moment(item.birthday).format("D");
          dataCalendar[numberDayBirthday - 1].birthday.push(item);
        });

        const offsetDayWeek = dayWeek.findIndex((day) => day.fullName === dataCalendar[0].dayWeek);

        if (offsetDayWeek == -1) {
          console.error("Error find offset day week");
        } else if (offsetDayWeek === 0) {
          setCalendar(dataCalendar);
          setCurrentMonth(currentMoment.format("YYYY-MM"));
          setLoader(false);
          return;
        }
        // offsetDayWeek - отставание дней от понедельника в текущем месяце
        // если offsetDayWeek ==0 значит текущий день понедельник и просто все пихаем в стейт
        // если не то дособираем дни предыдущего месяца и тоже в стейт

        let amountDayPrevMonth = currentMoment.subtract(1, "month").daysInMonth(); //количество дней в предудыщем месяце
        for (let i = 0; i < offsetDayWeek; i++) {
          dataCalendar.unshift({
            dayNumber: amountDayPrevMonth - i,
            prevMonth: true,
          });
        }
       
        setCalendar(dataCalendar);
        setCurrentMonth(currentMoment.format("YYYY-MM"));
        setLoader(false);

        //список сотрудников у которых день рождения в текущем месяце
      })
      .catch((err) => console.log(err));
  }, []);

  const mouseHover = useCallback((data) => {
    setListBirthdayEmployee({ hidden: false, data });
  }, []);
  const mouseLeave = useCallback(() => {
    setListBirthdayEmployee({ hidden: true, data: [] });
  }, []);

  return (
    <WrapperItemDashBoard title={"Дни рождения"}>
      <div className="DashBirthdayMonth">
        <ListDataEmployeeCalendar
          hidden={listBirthdayEmployee.hidden}
          dataEmployee={listBirthdayEmployee.data}
        />
        {loader ? (
          <MiniLoader opacity={loader} className="darkMiniLoader" />
        ) : (
          <div>
            <h5>{currentMonth}</h5>
            <div className="containerDateBirthday">
              <ul className="containerWeekDay">
                {dayWeek.map((item, index) => (
                  <li
                    key={index}
                    className={`${
                      (item.abbreviation === "Сб" || item.abbreviation === "Вс") && "weekend"
                    }`}
                  >
                    {item.abbreviation}
                  </li>
                ))}
              </ul>
              <ul className="containerNumberDay">
                {calendar.map((item, index) => (
                  <li
                    onMouseEnter={() => mouseHover(item.birthday)}
                    onMouseLeave={mouseLeave}
                    key={index}
                    className={`${
                      (item.dayWeek === "суббота" || item.dayWeek === "воскресенье") && "weekend"
                    } ${item.isCurrentDay && "currentDay"}
                    ${item.prevMonth && "prevMonth"}
                    ${item?.birthday?.length !== 0 && !item.prevMonth && "birthday"}`}
                  >
                    {item.dayNumber}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        )}
      </div>
    </WrapperItemDashBoard>
  );
}
export default memo(DashBirthdayMonth);
