import React from "react";
import { useState, useEffect, useReducer, createContext } from "react";
import { useParams, NavLink } from "react-router-dom";

import axios from "axios";

import { url } from "../../config/config";

import GoogleIcon from "../../component/additional/GoogleIcon/GoogleIcon";
import Loader from "../../component/additional/Loader/Loader";
import AccordionUnitsPrices from "../../component/AccordionUnitsPrices/AccordionUnitsPrices";

import TextField from "@mui/material/TextField";

import "./PriceCounterparty.css";

export const ContextDataPrice = createContext();

export default function PriceCouterparty() {
  const paramsUrl = useParams();

  const errorReducer = (state, action) => {
    switch (action.type) {
      case "newDetail":
        return {
          ...state,
          newDetail: !state.newDetail,
        };

      case "search":
        return {
          ...state,
          search: !state.search,
        };

      case "newPrice":
        return {
          ...state,
          newPrice: !state.newPrice,
        };

      default:
        break;
    }
  };

  const [loader, setLoader] = useState(true);
  const [textSearch, setTextSearch] = useState(``);
  const [machine, setMachine] = useState([]);
  const [nameNewDetail, setNameNewDetail] = useState(``);
  const [newPrice, setNewPrice] = useState(0);
  const [errorField, dispatchErrorField] = useReducer(errorReducer, {
    search: false,
    newDetail: false,
    newPrice: false,
  });
  const [flagAddNewDetail, setFlagAddNewDetail] = useState({
    machine: "",
    unit: "",
  });

  useEffect(() => {
    let params = {
      IDPerformer: paramsUrl.couterparty,
      machine: ``,
      unit: ``,
      nameDetail: textSearch,
    };
    axios.post(url + `prices/getprice/couterpartyprice`, params).then((res) => {
      setMachine(res.data.machineData);
      setLoader(false);
    });
  }, []);

  const searchPrices = async () => {
    if (!textSearch) {
      dispatchErrorField({ type: "search" });
      setTimeout(() => {
        dispatchErrorField({ type: "search" });
      }, 2000);
    } else {
      let params = {
        IDPerformer: paramsUrl.couterparty,
        machine: ``,
        unit: ``,
        nameDetail: textSearch,
      };
      let res = await axios.post(
        url + `prices/getprice/couterpartyprice`,
        params
      );
      setMachine(res.data.machineData);
    }
  };

  const submitNewDetail = async () => {
    if (nameNewDetail && newPrice) {
      let newDetail = {
        newDetail: nameNewDetail,
        newPrice,
        IDPerformer: paramsUrl.couterparty,
      };
      let res = await axios.post(url + `prices/adddetail`, newDetail);
      if (res.data.success) {
        setNameNewDetail(``);
        setNewPrice(``);
        setFlagAddNewDetail(res.data.data);
      }
      axios
        .post(url + `prices/getprice/couterpartyprice`, {
          IDPerformer: paramsUrl.couterparty,
        })
        .then((res) => {
          setMachine(res.data.machineData);
          setLoader(false);
        });
    } else if (!nameNewDetail && !newPrice) {
      dispatchErrorField({ type: "newDetail" });
      dispatchErrorField({ type: "newPrice" });
      setTimeout(() => {
        dispatchErrorField({ type: "newDetail" });
        dispatchErrorField({ type: "newPrice" });
      }, 2000);
    } else if (nameNewDetail && !newPrice) {
      dispatchErrorField({ type: "newPrice" });
      setTimeout(() => {
        dispatchErrorField({ type: "newPrice" });
      }, 2000);
    } else if (!nameNewDetail && newPrice) {
      dispatchErrorField({ type: "newDetail" });
      setTimeout(() => {
        dispatchErrorField({ type: "newDetail" });
      }, 2000);
    }
  };

  return (
    <ContextDataPrice.Provider value={setMachine}>
      <div className="box">
        <Loader opacity={loader} />
        <div className="outlinenav">
          <div className="border">
            <TextField
              error={errorField.search}
              sx={{ width: 450 }}
              id="outlined-basic"
              label="поиск по номеру чертежа"
              variant="outlined"
              onChange={(e) => setTextSearch(e.target.value)}
              onKeyUp={(e) => e.keyCode === 13 && searchPrices()}
            />
            <span className="openSB" onClick={searchPrices}>
              поиск
            </span>
          </div>
          <div className="border">
            <div>
              <TextField
                error={errorField.newDetail}
                label={`номер\название детали`}
                value={nameNewDetail}
                onChange={(e) => setNameNewDetail(e.target.value)}
              />
              <TextField
                error={errorField.newPrice}
                label={`цена без НДС`}
                type="number"
                value={newPrice}
                onChange={(e) => setNewPrice(e.target.value)}
              />
              <span className="openSB" onClick={submitNewDetail}>
                добавить
              </span>
            </div>
          </div>
          <NavLink to="/Analystics">
            <GoogleIcon icon={`undo`} />
            назад
          </NavLink>
        </div>
        <hr />
        <div className="ListMachine debts">
          {machine.map((machine, index) => {
            if (machine) {
              return (
                <AccordionUnitsPrices
                  flagNewDetail={flagAddNewDetail}
                  key={index}
                  machine={machine}
                  textSearch={textSearch}
                />
              );
            }
          })}
        </div>
      </div>
    </ContextDataPrice.Provider>
  );
}
