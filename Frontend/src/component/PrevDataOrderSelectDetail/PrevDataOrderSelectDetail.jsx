import { useEffect, useState, memo, useCallback } from "react";
import $axios from "../../config/axios";

import MiniLoader from "../additional/MiniLoader/MiniLoader";
import "./PrevDataOrderSelectDetail.css";

function PrevDataOrderSelectDetail({ selectDetail }) {
  const [loader, setLoader] = useState(true);
  const [isHover, setIsHover] = useState(false);
  const [currentOrders, setCurrentOrders] = useState({ totalAmount: 0, data: [] });

  useEffect(() => {
    $axios
      .get(`order/getordersbyname?nameOrder=${selectDetail}`)
      .then((res) => {
         
         
        const data = res.data;
        const totalAmount = data.reduce((total, curElem) => total + curElem.amount, 0);
        setLoader(false);
        setCurrentOrders({ totalAmount, data});
      })
      .catch((error) => console.log(`error get data order by name ,name detail = ${selectDetail},error = ${error}`));
  }, [selectDetail]);

  if (loader) {
    return <MiniLoader opacity={true} />;
  }
  if (currentOrders.data.length == 0) {
    return <h3>Данная деталь отсутствует в текущих заказах</h3>;
  } else {
    return (
      <div className="prevDataOrderSelectDetail" onMouseLeave={() => setIsHover(false)}>
        <p onMouseEnter={() => setIsHover(true)}>
          В данный момент заказано : {currentOrders.totalAmount} данных деталей
        </p>
        <ul className={`listDataPrevOrders ${isHover && "expand"}`}>
          {currentOrders.data.map((order, index) => (
            <li key={index} className="cardPrevOrder">
              <ul>
                <li>дата заказа: {order.date}</li>
                <li>
                  <ul className="prevDataItem">
                    <li>Исполнитель:</li>
                    <li>{order.performer?.name}</li>
                    <li>тел:{order.performer?.phone}</li>
                    <li>{order.performer?.email} </li>
                    <li> - {order.amount}шт.</li>
                  </ul>
                </li>
              </ul>
            </li>
          ))}
        </ul>
      </div>
    );
  }
}
export default memo(PrevDataOrderSelectDetail);
