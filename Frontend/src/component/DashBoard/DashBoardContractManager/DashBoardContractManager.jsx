import { useEffect, useState, memo } from "react";
import $axios from "./../../../config/axios";
import WrapperItemDashBoard from "./../../../container/WrapperItemDashBoard/WrapperItemDashBoard";
import MiniLoader from "./../../additional/MiniLoader/MiniLoader";
import ItemDataContractForDashBoard from "./ItemDataContractForDashBoard/ItemDataContractForDashBoard";

import "./DashBoardContractManager.css";

function DashBoardContractManager() {
  const [loader, setLoader] = useState(true);
  const [dataContract, setDataContract] = useState([]);
  useEffect(() => {    
    $axios
      .get("contract/getcontract/fordashboard")
      .then((res) => {
             
        setDataContract(res.data.data);
        setLoader(false);
      })
      .catch((err) => console.log(err));
  },[]);

  return (
    <WrapperItemDashBoard title={"Текущие контракты"}>
      <div className="DashBoardContractManager">
        {loader ? (
          <MiniLoader opacity={loader} className="darkMiniLoader" />
        ) : (
          <div>
            {dataContract.length === 0 ? (
              <h3>Контрактов не найдено</h3>
            ) : (
              <ul className="listContractDashBoard">
                {dataContract.map((_dataContract, index) => (
                  <ItemDataContractForDashBoard
                    key={index}
                    data={_dataContract.data}
                    dataProgress={_dataContract.dateProgress}
                  />
                ))}
              </ul>
            )}
          </div>
        )}
      </div>
    </WrapperItemDashBoard>
  );
}
export default memo(DashBoardContractManager);
