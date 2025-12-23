import { useState, useCallback } from "react";
import ControlIcon from "./../../component/additional/ControlIcon/ControlIcon";
import GoogleIcon from "../additional/GoogleIcon/GoogleIcon";
import MiniLoader from "./../additional/MiniLoader/MiniLoader";
import $axios from "../../config/axios";

export default function ControlPanelOrder({ setOpen, order, setOrderList }) {
  const [loader, setLoader] = useState(false);

  const urgentOrder = useCallback(
    async (e) => {
      setLoader(true);
      const id = order.id;
      const idGroup = order.idGroup;
      const urgentOrder = {
        id: id,
        idGroup: idGroup,
      };
      const responseUrgent = await $axios.post(`setorder/urgent`, urgentOrder);
      console.log(responseUrgent.data); //ok

      const updateListOrder = await $axios.post(`order`);
      setOrderList(updateListOrder.data);
      setLoader(false);
    },
    [order]
  );

  const disableUrgentOrder = useCallback(async () => {
    setLoader(true);
    const id = order.id;
    const idGroup = order.idGroup;
    const disableUrgentOrder = {
      id: id,
      idGroup: idGroup,
    };

   try {
    const disableUrgent =await $axios.post('setorder/disableurgent',disableUrgentOrder)
    if(disableUrgent.data==='ok'){
      const updateListOrder = await $axios.post(`order`)
      setOrderList(updateListOrder.data)
      setLoader(false)
    }
    
   } catch (error) {

    console.log("🚀 ~ disableUrgentOrder ~ error:", error)
    
   }


  }, [order]);

  const removeOrder = useCallback(async () => {
    setLoader(true)
    const idRemove = order.id;
    const idGroupRemove = order.idGroup;
    const orderName = order.order;
    const amount = order.amount;
    const namePerformer = order.performer.name;

    try {
      const removeOrder = await $axios.delete(
        `setorder?idRemove=${idRemove}&idGroupRemove=${idGroupRemove}&orderName=${orderName}&amount=${amount}&performer=${namePerformer}`
      );
      console.log(removeOrder);
      const updateDateOrder = await $axios.post(`order`);
      setOrderList(updateDateOrder.data);
      setLoader(false)
    } catch (error) {
      console.log("🚀 ~ removeOrder ~ error: control panel order", error);
      setLoader(false)
    }
  }, [order]);

  return (
    <ul className="listIcon ">
      {loader ? (
        <MiniLoader opacity={loader} style={{ color: `#c62828` }} />
      ) : (
        <>
          <li onClick={removeOrder}>
            <ControlIcon title={`удалить/заказ пришел`} icon={`delete`} color={order.urgent ? `#c62828` : ``} />
          </li>
          {!order.urgent ? (
            <>
              <li onClick={urgentOrder}>
                <ControlIcon title={"изменить приоритет"} icon={`priority_high`} />
              </li>
            </>
          ) : (
            <li onClick={disableUrgentOrder}>
              <ControlIcon title={"понизить приоритет"} icon={`low_priority `} color={order.urgent ? `#c62828` : ``} />
            </li>
          )}

          <li onClick={() => setOpen(true)}>
            {order.amount > 1 && (
              <ControlIcon
                title={`подтвердить часть заказа`}
                icon={`delete_sweep `}
                color={order.urgent ? `#c62828` : ``}
              />
            )}
          </li>
        </>
      )}
    </ul>
  );
}

// return (
//    <ul className="listIcon ">
//      {loader ? (
//        <MiniLoader opacity={loader} style ={{color:`#c62828`}} />
//      ) : (
//        <>
//          <li onClick={removeOrder}>
//            <ControlIcon title={`удалить/заказ пришел`} icon={`delete`} color={order.urgent ? `#c62828` : ``} />
//          </li>

//          <li onClick={urgentOrder}>
//            {!order.urgent && <ControlIcon title={"изменить приоритет"} icon={`priority_high`} />}
//          </li>
//          <li onClick={() => setOpen(true)}>
//            {order.amount > 1 && (
//              <ControlIcon
//                title={`подтвердить часть заказа`}
//                icon={`delete_sweep `}
//                color={order.urgent ? `#c62828` : ``}
//              />
//            )}
//          </li>
//        </>
//      )}
//    </ul>
//  );
