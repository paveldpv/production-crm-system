import { useEffect, useState, memo } from "react";
import $axios from "./../../../config/axios";
import WrapperItemDashBoard from "./../../../container/WrapperItemDashBoard/WrapperItemDashBoard";
import MiniLoader from "./../../additional/MiniLoader/MiniLoader";
import GoogleIcon from "./../../additional/GoogleIcon/GoogleIcon";
import moment from "moment";
import { getNumberAndName } from "./../../../function/getNameOrNumber";

import "./DashRecentOrder.css";
function DashRecentOrder() {
  const [loader, setLoader] = useState(true);
  const [dataOrders, setDataOrders] = useState([]);
  useEffect(() => {
    $axios
      .post("historyorder", { limitStart: 0, limitEnd: 15 })
      .then((res) => {
        setDataOrders(
          res.data.data.map((order) => ({
            ...order,
            date: moment(order.date).format("ll"),
            dateEnd: moment(order.dateEnd).format("ll"),
          }))
        );
        setLoader(false);
      })
      .catch((err) => console.log(err));
  }, []);
  return (
    <WrapperItemDashBoard title={"Недавние заказы"}>
      <div className="DashRecentOrder">
        {loader ? (
          <MiniLoader opacity={loader} className="darkMiniLoader" />
        ) : (
          <div className="ListRecentOrder">
            {dataOrders.map((order, index) => (
              <ul key={index}>
                <li>{getNumberAndName(order.order).name}</li>
                <ul className="ListDate">
                  <li>
                    <GoogleIcon icon={"upload"} title={`заказано...`} />
                    {order.date}
                  </li>
                  <li>
                    <GoogleIcon color={'#2e7d32'} icon={"download"} title={"...отдано"} />
                    {order.dateEnd}
                  </li>
                </ul>
                <li></li>
              </ul>
            ))}
          </div>
        )}
      </div>
    </WrapperItemDashBoard>
  );
}
export default memo(DashRecentOrder);
