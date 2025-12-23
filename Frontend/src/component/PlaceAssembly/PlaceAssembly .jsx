import uniqid from "uniqid";
import axios from "axios";
import { useState, useRef, useEffect } from "react";

import { Button, TextField } from "@mui/material";

import ConstructorPlaceAssembly from "../ConstructorPlaceAssembly/ConstructorPlaceAssembly";
import ControlAmountPanel from "../additional/ControlAmoutPanel/ControlAmountPanel";

import { url } from "./../../config/config";
import { getRandomColor } from "../../function/getRandomColor";
import "./PlaceAssembly.css";
import $axios from "../../config/axios";

export default function PlaceAssembly({
  setModalOpen,
  place = [],
  addressPlace,
  namePlace,
  idPlace,
  setLoader,
  description,
  setDataPlace,
}) {
  const [amountMachine, setAmountMachine] = useState(place.length != 0 ? place.length : 3);
  const [machine, setMachine] = useState(place);
  const [error, setError] = useState(false);
  const namePlaceRef = useRef(null);
  const addressPlacesRef = useRef(null);
  const descriptionRef = useRef(null);

  useEffect(() => {
    if (place.length != 0) return;
    const arrMachine = new Array(amountMachine).fill(1).map((el, index) => {
      const randomColor = getRandomColor();
      return {
        id: uniqid(),
        isDragging: false,
        crawlTransform: false,
        colors: {
          fillBase: randomColor,
          fillCarrier: randomColor,
          fillGearBox: randomColor,
          fillTailstock: randomColor,
          fillHeadstock: randomColor,
          fillApron: randomColor,
        },
        service: {
          x: index <= 7 ? 540 : 720,
          y: index <= 7 ? 80 * index : 80 * (index - 8),
          width: 150,
          height: 60,
          rotation: 0,
          scaleX: 1,
          scaleY: 1,
        },
      };
    });
    setMachine(arrMachine);
  }, []);

  const addMachine = (e) => {
    const randomColor = getRandomColor();
    const newMachine = {
      id: uniqid(),
      isDragging: false,
      crawlTransform: false,
      colors: {
        fillBase: randomColor,
        fillCarrier: randomColor,
        fillGearBox: randomColor,
        fillTailstock: randomColor,
        fillHeadstock: randomColor,
        fillApron: randomColor,
      },
      service: {
        x: amountMachine <= 7 ? 540 : 720,
        y: amountMachine <= 7 ? 80 * amountMachine : 80 * (amountMachine - 8),
        width: 150,
        height: 60,
        rotation: 0,
        scaleX: 1,
        scaleY: 1,
      },
    };
    setMachine((prev) => {
      if (prev.length == 16) return prev;
      else return [...prev, newMachine];
    });
  };
  const subtractMachine = () => {
    setMachine((prev) => {
      if (prev.length == 1) return prev;
      prev.pop();
      return prev;
    });
  };

  const submitPlaceAssembly = async () => {
    
    const validMachine = machine.filter((el) => el.useful || el.crawlTransform);
    const newNamePlace = namePlaceRef.current.value;
    const newAddressPlace = addressPlacesRef.current.value;
    const newDescription = descriptionRef.current.value;
    if (!newNamePlace && !namePlace) {
      setError(true);
      setTimeout(() => {
        setError(false);
      }, 1500);
      return;
    }
    if (validMachine.length == 0) return;

    try {
      setLoader(true);
      const response = await axios.post(url + `places/sumbitplace`, {
        idPlace: idPlace || uniqid(namePlace),
        namePlace: newNamePlace || namePlace,
        addressPlace: newAddressPlace || addressPlace,
        description: newDescription || description,
        data: validMachine,
      });
      if (setDataPlace) {
       const updatePlace = await $axios.post(`place/getplaces`,{idPlace})
       setDataPlace(updatePlace.data);
        setLoader(false);
      }

      setLoader(false);
    } catch (error) {
      throw error;
    }
    setModalOpen(false);
  };

  return (
    <div className="place">
      <div className="editPlace">
        <div className="constructorPlace">
          <ConstructorPlaceAssembly amountMachine={amountMachine} setMachine={setMachine} machine={machine}  />
        </div>
        <div className="paramsPlace">
          <ControlAmountPanel
            title={`колличество станков`}
            setAmount={setAmountMachine}
            add={addMachine}
            subtract={subtractMachine}
            amount={amountMachine}
          />
          <div className="optionsPlacesParams">
            <div>
              <span>Имя Цеха</span>
              <hr />
              <div>
                <TextField
                  defaultValue={namePlace}
                  sx={{ input: { paddingLeft: "2.5rem" } }}
                  placeholder={"название площадки"}
                  size="small"
                  autoComplete="off"
                  inputRef={namePlaceRef}
                  error={error}
                  multiline={true}
                  maxRows={5}
                />
              </div>
            </div>
            <div>
              <span>Адрес</span>
              <hr />
              <div>
                <TextField
                  defaultValue={addressPlace}
                  multiline={true}
                  maxRows={5}
                  sx={{ input: { paddingLeft: "2.5rem" } }}
                  placeholder={"адрес производства"}
                  autoComplete="off"
                  size="small"
                  inputRef={addressPlacesRef}
                />
              </div>
            </div>
            <div>
              <span>Описание*</span>
              <hr />
              <div>
                <TextField
                  defaultValue={description}
                  multiline={true}
                  maxRows={5}
                  sx={{ input: { paddingLeft: "2.5rem" } }}
                  placeholder={"описание/комментарии"}
                  autoComplete="off"
                  size="small"
                  inputRef={descriptionRef}
                />
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="controlPlace">
        <Button variant="contained" color="success" style={{ margin: 5 }} onClick={submitPlaceAssembly}>
          Сохранить
        </Button>
        <Button variant="contained" onClick={() => setModalOpen(false)} color="error" style={{ margin: 5 }}>
          Отмена
        </Button>
      </div>
    </div>
  );
}
