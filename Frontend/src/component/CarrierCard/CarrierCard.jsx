import React from "react";
import moment from "moment/moment";
import GoogleIcon from "../additional/GoogleIcon/GoogleIcon";

import "./CarrierCard.css";

export default function CarrierCard({
  sender,
  receiver,
  freight,
  stateDate,
  stateName,
  isPaid,
  orderId,
  orderDates,
}) {
   let delayDate = moment(orderDates.warehousing).isBefore(moment().format(`YYYY MM DD`))
 
  //payment //id
  return (
    <div className="cardPerformer delivery">
      <div className="statusCarrier">
        <span>{stateName}</span>
        <br />
        <span>{stateDate}</span>
        <br />
        <br />
        <div className={`${delayDate &&"alert"}`}>
           <span>дата начала платного хранения</span>
           <br />
           <span>{orderDates.warehousing}</span>
        </div>
      </div>
      <hr />
      <div>
        <span>отправитель : {sender.name}</span>
        <br />
        <span>ИНН : {sender.inn}</span>
        <br />
        <span>адрес отправителя : {sender.address}</span>
        <br />
        <span className="phone">контактный телефон : {sender.phones}</span>
        <br />
      </div>
      <hr />
      <div>
        <span>груз для {receiver.name}</span>
        <br />
        <span>ИНН : {receiver.inn}</span>
        <br />
      </div>
      <hr />
      <div>
        <div>
          <span>трек : {orderId}</span>
          <br />
          <span>наименование : {freight.name}</span>
          <br />
          <span>мест : {freight.places}</span>
          <br />
          <span>вес : {freight.weight} кг</span>
          <br />
        </div>
        <div>
          {isPaid ? (
            <span>
              Доставка оплачена
              <GoogleIcon icon={`done`} color={`#28C628`} />
            </span>
          ) : (
            <span>
              Груз не оплачен
              <GoogleIcon icon={"close"} color={"#C62828"} />
            </span>
          )}
        </div>
      </div>
    </div>
  );
}
