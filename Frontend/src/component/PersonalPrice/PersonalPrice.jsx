import React, { useState, useEffect } from "react";
import axios from "axios";

import GoogleIcon from "../additional/GoogleIcon/GoogleIcon";
import ModalRedactPrice from "../ModalRedactPrice/ModalRedactPrice";

import { Modal } from "@mui/material";
import Tooltip from "@mui/material/Tooltip";
import { url } from "../../config/config";

import "./PersonalPrice.css";
import { useReducer } from "react";

const reducerPayment = (state,action) => {
  
  switch (action) {
    case "vat":
      return { notVat: false, vat: true, cash: false };
    case "not vat":
      return { notVat: true, vat: false, cash: false };
    case "cash":
      return { notVat: false, vat: false, cash: true };
  }
};

export default function PersonalPrice({
  nameDetail,
  src,
  index,
  id,
  setPrices,
  params,
  price,
  priceVAT,
  priceCash,
  initialNameDetail
}) {
  const [payment, setPayment] = useState(price);
  const [open, setOpen] = useState(false);
  const [selectPayment, dispatchPayment] = useReducer(reducerPayment, {
    notVat: true,
    vat: false,
    cash: false,
  });

  useEffect(() => {
    setPayment(price);
  }, [price, priceCash, priceVAT]);

  const deletePrice = async () => {
    let res = await axios.delete(url + `price/deletedetail?iddetail=${id}`);
    if (res.data) {
      axios
        .post(url + `prices/getprice/couterpartyprice`, params)
        .then((res) => {
          setPrices(res.data.priceData);
        });
    } else {
      console.log(`error server ,delete error`);
    }
  };
  const changePayment = (e) => {
    let payment = e.target.parentNode.getAttribute("data-payment");
    switch (payment) {
      case "vat":
        setPayment(priceVAT);       
        dispatchPayment(payment);        
        break;
      case "not vat":
        setPayment(price);
        dispatchPayment(payment);   
        break;
      case "cash":
        setPayment(priceCash);
        dispatchPayment(payment);   
        break;
    }
  };

  return (
    <div>
      <ul className="listPrice elements">
        <li>{index}</li>
        <li>{nameDetail}
        <br />
        <p>запись в прайсе - {initialNameDetail}</p>
        </li>
        <li className="editionPrice" id={id}>
          <div onClick={() => setOpen(true)}>
            <GoogleIcon icon={`edit`} color={`#fedfaa`} />
          </div>
          <div onClick={deletePrice}>
            <GoogleIcon icon={`delete`} color={`#fedfaa`} />
          </div>
        </li>
        <li className="payments">
          <ul onClick={changePayment}>
            <Tooltip title="С НДС">
              <li data-payment="vat">
                <GoogleIcon icon={`savings`} color={selectPayment.vat?`#c62828`:`#fedfaa`} />
              </li>
            </Tooltip>
            <Tooltip title="без НДС">
              <li data-payment="not vat">
                <GoogleIcon icon={`payments`} color={selectPayment.notVat?`#c62828`:`#fedfaa`} />
              </li>
            </Tooltip>
            <Tooltip title="cash">
              <li data-payment="cash">
                <GoogleIcon icon={`money`} color={selectPayment.cash?`#c62828`:`#fedfaa`} />
              </li>
            </Tooltip>
          </ul>
          <div>
            {payment == 0
              ? "отсутсвует"
              : new Intl.NumberFormat("ru-RU", {
                  style: "currency",
                  currency: "RUB",
                }).format(payment)}
          </div>
        </li>
        <li>
          {src ? (
            <a href={url + src} target="blank">
              <GoogleIcon icon={`image`} color={`#fedfaa`} />
            </a>
          ) : (
            <span className="notSrc">
              <GoogleIcon icon={`image_not_supported`} color={`#fedfaa`} />
            </span>
          )}
        </li>
      </ul>
      <Modal open={open} onClose={() => setOpen(false)} >
        <div>
          <ModalRedactPrice
            id={id}
            setOpen={setOpen}
            params={params}
            setPrices={setPrices}
          />
        </div>
      </Modal>
    </div>
  );
}
