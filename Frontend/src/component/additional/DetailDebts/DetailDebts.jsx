import React, {  useState } from "react";
import InputDebt from "../InputDebt/InputDebt";
import GoogleIcon from "../GoogleIcon/GoogleIcon";
import MyModalEditDebt from "../MyModalEditDebt/MyModalEditDebt";

import "./DetailDebts.css";


export default function AccorionDebts(props) {
  

  const [detailDebt, setDetailDebts] = useState({});
  const [openModalEditDebt, setOpenModalEditDebt] = useState(false); 
  
  

  const handlerHiddenDebts = ()=>{
    props.setHiddenDebts(prev=>!prev)
    if(props.hiddenDebts){
      setTimeout(() => {
        window.scrollTo({
          left:0,top:props.data.length*80,behavior:'smooth'
        })
      }, 200);
    }
    else{
      setTimeout(() => {
        window.scrollTo({
          left:0,top:150,behavior:'smooth'
        })
      }, 200);
    }
    

  }

  const sliceDebts = (dataDebts = [], hidden) => {    
    return hidden ? dataDebts.slice(-5) : dataDebts;

  };

  let totalPrice = props.data.reduce((a, b) => {
    return Number(a) + Number(b.price);
  }, 0);

  const editDept = (e) => {
    let detail = e.target.parentNode.getAttribute(`data`);
    setDetailDebts(JSON.parse(detail));
    setOpenModalEditDebt(true);
  };

  return (
    <div>
      <div className={`WrapperDebts`} >
        {sliceDebts(props.data, props.hiddenDebts).map((debstDetails, index) => {
          return (
            <div
              key={index}
              className={
                debstDetails.price < 0
                  ? `headerDebts elements coming`
                  : `headerDebts elements`
              }
            >
              <span>{debstDetails.product}</span>
              <span>{debstDetails.date}</span>
              <span>
                {new Intl.NumberFormat("ru-RU", {
                  style: "currency",
                  currency: "RUB",
                }).format(debstDetails.price)}
              </span>
              <span>{debstDetails.senderId}</span>
              <span data={JSON.stringify(debstDetails)} onClick={editDept}>
                <GoogleIcon
                  icon={`edit`}
                  color={`#fedfaa`}
                  toltip={`Изменить`}
                />
              </span>
            </div>
          );
        })}
      </div>
      <hr />
      {
        props.data.length>5 &&
        <div className={`hiddenButton`}>
        <hr />
        <button onClick={handlerHiddenDebts}>
          {!props.hiddenDebts ? "Скрыть" : "Показать"}
        </button>
        <hr />
      </div>
      }
      <hr />
      <div ref={props.refTableInput}>
        <InputDebt people={props.people} setDebts={props.setDebts} />
      </div>
      <div className={totalPrice < 0 ? `totalPrcie coming` : `totalPrcie`}>
        <span>итог : {totalPrice >= 0 ? `мы должны` : `нам должны`}</span>
        <span>{Math.abs(totalPrice)} Р</span>
      </div>
      <MyModalEditDebt
        open={openModalEditDebt}
        setOpen={setOpenModalEditDebt}
        product={detailDebt.product}
        price={detailDebt.price}
        id={detailDebt.currentId}
        type={`editdebt`}
        people={props.people}
        setData={props.setDebts}
      />
    </div>
  );
}
