import React, { useEffect, useState, useContext } from "react";
import axios from "axios";

import Button from "@mui/material/Button";

import MiniLoader from "./../additional/MiniLoader/MiniLoader";
import EditValuePrice from "../EditValuePrice/EditValuePrice";
import EditPositionPrice from "../EditPositionPrice/EditPositionPrice";

import { getNumberAndName } from "../../function/getNameOrNumber";

import { ContextDataPrice } from "./../../pages/PrciceCouterparty/PriceCouterparty";

import { url } from "../../config/config";

import "./ModalRedactPrice.css";

export default function ModalRedactPrice({
  id,
  setOpen,
  params,
  setPrices,
  redactAll,
}) {
  const [dataDetail, setDataDetail] = useState(``);
  const [loader, setLoader] = useState(true);
  const [price, setPrice] = useState(0);
  const [priceVAT, setPriceVAT] = useState(0);
  const [priceCash, setPriceCash] = useState(0);
  const [machine, setMachine] = useState(``);
  const [unit, setUnit] = useState(``);
  const [catalogMachine, setCatalogMachine] = useState([
    { name: `станок не определен` },
  ]);
  const [catalogUnit, setCatalogUnit] = useState([]);
  const [disabled, setDisabled] = useState(false);
  const [initialName, setInitialName] = useState(``);
  const [drawings, setDrawings] = useState([]);
  const [currentDrawing, setCurrentDrawing] = useState(``);

  const setContextMachine = useContext(ContextDataPrice);

  useEffect(() => {
    const getInitialData = async () => {
      try {
        const dataPrice = await axios.get(
          url + `price/getdetail/byid?id=${id}`
        );
        let { price, priceCash, priceVAT, position, src, initialNameDetail } =
          dataPrice.data;

        setDataDetail(dataPrice.data);
        setPrice(price);
        setPriceCash(priceCash);
        setPriceVAT(priceVAT);
        setInitialName(initialNameDetail);

        setMachine(position.unit.machine);
        setUnit(position.unit.unit);

        const dataCatalogMachine = await axios.get(
          `${url}exploer?path=Чертежи станков`
        );
        setCatalogMachine([
          ...dataCatalogMachine.data.files,
          { name: `станок не определен` },
        ]);

        if (position.unit.machine != "станок не определен") {
          const dataCatalogUnit = await axios.get(
            `${url}exploer?path=Чертежи станков/${position.unit.machine}`
          );
          setCatalogUnit(dataCatalogUnit.data.files);

          const dataDrawings = await axios.get(
            `${url}exploer?path=Чертежи станков/${position.unit.machine}/${position.unit.unit}Каталог`
          );
          setDrawings(dataDrawings.data.files);
          let name = src.split(`/`);
          setCurrentDrawing(name[name.length - 1]);
        } else {
          setCatalogUnit([{ name: "узел не найден" }]);
          setUnit("узел не найден");
          setDisabled(true);
        }

        setLoader(false);
      } catch (error) {
        alert(`server data error,go to console`);
        console.error(error);
      }
    };
    getInitialData();
  }, []);

  const changeMachine = async (e) => {
    if (e.target.value != `станок не определен`) {
      setDisabled(false);
      setMachine(e.target.value);
      const dataUnit = await axios.get(
        `${url}exploer?path=Чертежи станков/${e.target.value}`
      );
      setCatalogUnit(dataUnit.data.files);
      setUnit((dataUnit?.data?.files[0]?.name).replace(`Каталог`, ``));
    } else {
      setMachine(e.target.value);
      setCatalogUnit([{ name: "узел не найден" }]);
      setUnit("узел не найден");
      setDisabled(true);
    }
  };

  const changeUnit = async (e) => {
    setUnit(e.target.value);
    const dataDrawings = await axios.get(
      `${url}exploer?path=Чертежи станков/${machine}/${e.target.value}Каталог`
    );
    setDrawings(dataDrawings.data.files);
  };

  const saveDetailPrice = async (e) => {
    setLoader(true);
    e.preventDefault();
    let src =
      machine != "станок не определен"
        ? `static/Чертежи станков/${machine}/${unit}Каталог/${currentDrawing}`
        : null;
    let nameDetail =
      machine != "станок не определен"
        ? getNumberAndName(currentDrawing).name
        : initialName;
    let updatePrice = {
      id: id,
      data: {
        initialNameDetail: initialName,
        position: {
          numberInSpec: getNumberAndName(currentDrawing).number,
          unit: {
            machine,
            unit,
          },
        },
        priceCash,
        nameDetail,
        priceVAT,
        price,
        src,
      },
    };
    console.log(updatePrice);
    let result = await axios.post(
      url + `price/updateprice/detail`,
      updatePrice
    );
    if (result.data) {
      let price = await axios.post(
        url + `prices/getprice/couterpartyprice`,
        params
      );

      setLoader(false);
      setContextMachine(price.data.machineData);

      // params.unit= unit
      // params.machine=machine
      // await axios.post(
      //   url + `prices/getprice/couterpartyprice`,
      //   params
      // ).then(res=>setPrice(res.data.priceData))

      // setPrices(price.data.priceData);
      setOpen(false);
    }
  };

  return (
    <div className="WindowsModal">
      <MiniLoader opacity={loader} />
      <form onSubmit={saveDetailPrice}>
        <fieldset className="fieldset WrapperFieldSet ">
          <legend>
            {/jpg/.test(dataDetail.nameDetail)
              ? dataDetail.nameDetail.replace(`.jpg`, ``)
              : dataDetail.nameDetail}
          </legend>
          <fieldset className="fieldSet ">
            <legend>Размещение детали</legend>
            <EditPositionPrice
              changeMachine={changeMachine}
              machine={machine}
              catalogMachine={catalogMachine}
              unit={unit}
              catalogUnit={catalogUnit}
              disabled={disabled}
              initialName={initialName}
              setInitialName={setInitialName}
              changeUnit={changeUnit}
              drawings={drawings}
              currentDrawing={currentDrawing}
              setCurrentDrawing={setCurrentDrawing}
            />
          </fieldset>
          <fieldset className="fieldSet">
            <legend>цена</legend>
            <EditValuePrice
              setPrice={setPrice}
              setPriceCash={setPriceCash}
              setPriceVAT={setPriceVAT}
              price={price}
              priceCash={priceCash}
              priceVAT={priceVAT}
            />
          </fieldset>
        </fieldset>
        <div className="GroupButtons">
          <Button
            variant="contained"
            color="success"
            style={{ margin: 5 }}
            type="submit"
          >
            Сохранить
          </Button>
          <Button
            variant="contained"
            onClick={() => setOpen(false)}
            color="error"
            style={{ margin: 5 }}
          >
            отмена
          </Button>
        </div>
      </form>
    </div>
  );
}
