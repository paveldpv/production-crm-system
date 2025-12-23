import { useEffect, useCallback, useState, memo } from "react";
import $axios from "./../../../config/axios";
import WrapperItemDashBoard from "./../../../container/WrapperItemDashBoard/WrapperItemDashBoard";
import MiniLoader from "./../../additional/MiniLoader/MiniLoader";
import CarrierCard from "../../CarrierCard/CarrierCard";
import GoogleIcon from "./../../additional/GoogleIcon/GoogleIcon";
import { mockData } from "./mockData";
import { debounce } from "./../../../function/debounce";
import "./DashDeliveries.css";

export default function DashDeliveries() {
  const [loader, setLoader] = useState(true);
  const [dataDeliverDHL, setDataDeliverDHL] = useState([]);
  const [hover, setHover] = useState(false);
  useEffect(() => {
    
    setTimeout(() => {
      $axios
        .post("getgooods", { carrier: "DHL", params: {} })
        .then((res) => {
          console.log(res.data);
         setDataDeliverDHL(res.data);
          setLoader(false);
        })
        .catch((err) => console.error(err));
    }, 3000);
  }, []);
  const mouseEntry = useCallback(() => {
    setHover(true);
  }, []);

  const mouseLeave = useCallback((e) => {
    setHover(false);
  }, []);

  return (
    <WrapperItemDashBoard title={"Доставки"}>
      <div className="DashDeliveries">
        {loader ? (
          <MiniLoader opacity={loader} className="darkMiniLoader" />
        ) : (
          <div>
            {dataDeliverDHL.length !== 0 && (
              <div
                hidden={hover}
                className={`cardsCarrier ${dataDeliverDHL.length!==1 && 'manyCarrier'}`}
                style={
                  hover ? { opacity: 0.95, right: "105%" } : { opacity: 0.4, right: "-300%" }
                }
                onMouseLeave={mouseLeave}
              >
                {dataDeliverDHL.length !== 0 &&
                  dataDeliverDHL.map((order, index) => (
                    <CarrierCard
                      key={index}
                      sender={order.sender}
                      receiver={order.receiver}
                      freight={order.freight}
                      stateDate={order.stateDate}
                      stateName={order.stateName}
                      isPaid={order.isPaid}
                      orderId={order.orderId}
                      orderDates={order.orderDates}
                    />
                  ))}
              </div>
            )}
            <ul>
              {dataDeliverDHL.length === 0 ? (
                <li className="no_carrier">
                  <GoogleIcon icon="local_shipping " color={"#fedfaa"} />
                  <span>Нет доставок</span>
                </li>
              ) : (
                <li
                  className="itemCarriers"
                  data-amount-deliver={dataDeliverDHL.length !== 0 && dataDeliverDHL.length}
                  onMouseEnter={mouseEntry}
                >
                  <GoogleIcon icon="local_shipping " color={"#fedfaa"} />
                  <span>Деловые Линии</span>
                </li>
              )}
            </ul>
          </div>
        )}
      </div>
    </WrapperItemDashBoard>
  );
}
