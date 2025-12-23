import axios from "axios";
import { useFormik } from "formik";
import { useEffect, useReducer, useState } from "react";
import $axios from "../../config/axios";
import uniqid from "uniqid";
import moment from "moment";
import { initialDataForm } from "../FieldFormContact/itialDataForm";

import { Button } from "@mui/material";
import FieldFormContract from "../FieldFormContact/FieldFormContract";
import PreviewPlaceAssembly from "./../PreviewPlaceAssembly/PreviewPlaceAssembly";
import MiniLoader from "../additional/MiniLoader/MiniLoader";
import Alert from "./../additional/Alert/Alert";
import { validaterFormSchema } from "../FieldFormContact/validaterFormSchema/validaterFormSchema";
import { variantAnswer } from "../../function/VariantAnswer";
import { TryConvertToHex } from "../../function/TryConvertToHex";

import "./FormContract.css";

export default function FormContract({ setOpenFormContract, idPlace, setLoader, loader }) {
  const reducerMessage = (state, action) => {
    switch (action) {
      case "CLOSE":
        return { status: ``, message: "", alert: false };
      case "END_CONTRACT":
        return { status: "END_CONTRACT", message: "завершить контракт", alert: true };
      case "REMOVE_CONTRACT":
        return {
          status: "REMOVE_CONTRACT",
          message: "Удалить котрак(данные не будут записаны в историю - и все данные ко договору будут стерты)",
          alert: true,
        };
      case `NEW_CONTRACT`:
        return { status: `NEW_CONTRACT`, message: "Добавлен новый контракт", alert: true };
      case `UPDATE`:
        return { status: `UPDATE`, message: `Контракт Обновлен`, alert: true };
      default:
        return { status: `ERROR`, message: `ОШИБКА БД`, alert: true };
    }
  };
  const [dataPlace, setDataPlace] = useState(null);
  const [allEmployee, setAllEmployee] = useState([]);
  const [currentMachine, setCurrentMachine] = useState(``);
  const [formLoader, setFormLoader] = useState(false);

  const [dataContract, setDataContract] = useState({ idContract: null, idCurrentMachine: null });
  const [dataForm, setDataForm] = useState(initialDataForm());

  const [messageAlert, dispatcherMessage] = useReducer(reducerMessage, { status: ``, message: "", alert: false });

  useEffect(() => {
    const getInitialData = async () => {
      setLoader(true);
      const [place, allEmployee] = await axios.all([
        $axios.post(`place/getplaces`, { idPlace }),
        $axios.post(`employee/getallemployees`),
      ]);
     
      setDataPlace(place.data);
      setAllEmployee(allEmployee.data);
      setLoader(false);
    };
    getInitialData();
  }, []);

  const formik = useFormik({
    validationSchema: validaterFormSchema,
    enableReinitialize: true,
    initialValues: dataForm,
    onSubmit: async (data) => {
      setLoader(true)
      data.technicalSpecification.colorsMachine.map((el) => (el.hexColor = TryConvertToHex(el.color))); //добовялем hex знначение цветов

      //?изменяю цвета на фронте в соответсвии с новыми цветами
      const colorsToPlace = data.technicalSpecification.colorsMachine.reduce((accum, color) => {
        return { ...accum, ...{ [color.typeUnit]: color.hexColor } };
      }, {});

      const newColorsData = dataPlace.data.map((el) =>
        el.id === currentMachine ? { ...el, colors: colorsToPlace } : el
      );
      setDataPlace({ ...dataPlace, data: newColorsData });
      //?изменяю цвета на фронте в соответсвии с новыми цветами

      if (!data.startWorkInBuyer.on) data.startWorkInBuyer.payment.price = null; //если пускналадочные работы отменены  - удаляем цену

      const submitData = {
        idContract: dataContract?.idContract || uniqid(moment().format("YYYYMMDD")),
        idCurrentMachine: dataContract?.idCurrentMachine || currentMachine,
        data,
      };

      const submit = await $axios.post("contract/submitocntact", submitData);

      const updatePlace = $axios.post(`place/getplaces`, { idPlace })
      setDataPlace((await updatePlace).data)
      

      dispatcherMessage(submit.data.done);
      submit.data.success &&
        setDataContract({ idContract: submitData.idContract, idCurrentMachine: submitData.idCurrentMachine });
        setLoader(false)
    },
  });

  const selectCurrentMachine = async (id) => {
    setFormLoader(true);
    setCurrentMachine(id);    
    const data = await $axios.post("contract/getcontract", { idCurrentMachine: id });
    console.log(data);

    setFormLoader(false);

    if (data.data.length === 0) {
      setDataForm(initialDataForm());
      setDataContract({ idContract: null, idCurrentMachine: null });
      return;
    }
    setDataContract({ idContract: data?.data[0].idContract, idCurrentMachine: data?.data[0].idCurrentMachine });

    const {
      service,
      dateContract,
      executorInfo,
      buyerInfo,
      payment,
      technicalSpecification,
      startWorkInBuyer,
      performingStaff,
      sparePath,
    } = data?.data[0].data;

    setDataForm(
      initialDataForm(
        service,
        dateContract,
        executorInfo,
        buyerInfo,
        payment,
        technicalSpecification,
        startWorkInBuyer,
        performingStaff,
        sparePath
      )
    );
  };

  const updateContact = async (success = false) => {
    if (!success) return;
    try {
      switch (messageAlert.status) {
        case "END_CONTRACT":
          setFormLoader(true);
          const responseEndContract = await $axios.post("contract/endcontract", {
            idContract: dataContract.idContract,
          });
          if (responseEndContract.data) {
            // setDataForm(initialDataForm());
            // setDataContract({ idContract: "", idCurrentMachine: "" });
            const updatePlace = await $axios.post(`place/getplaces`, { idPlace });
            setDataPlace(updatePlace.data);
            setFormLoader(false);
            setCurrentMachine(``);
          }

          break;
        case "REMOVE_CONTRACT":
          setFormLoader(true);
          const responseRemoveContract = await $axios.post("contract/removecontract", {
            idContract: dataContract.idContract,
          });
          if (responseRemoveContract.data.success) {
            const updatePlace = await $axios.post(`place/getplaces`, { idPlace });
            setDataPlace(updatePlace.data);
            setFormLoader(false);
            setCurrentMachine(``);
          }
          break;
        default:
          return;
      }
    } catch (error) {
      console.error(error);
    }
  };

  const autoCompleteContract = async (e) => {
    setFormLoader(true);
    try {
      const contractFile = new FormData();
      const typeFile = e.target.files[0].name.split(".")[1];
      contractFile.append(`contract`, e.target.files[0], typeFile);
      const result = (await $axios.post("contract/analysis", contractFile)).data;
      const {
        service,
        dateContract,
        executorInfo,
        buyerInfo,
        payment,
        technicalSpecification,
        startWorkInBuyer,
        performingStaff,
        sparePath,
      } = result;
      

      setDataForm(
        initialDataForm(
          [...service,{ name: `descriptionMachine`, placeholder: `быстрое описание`, value: undefined },],
          dateContract,
          executorInfo,
          buyerInfo,
          payment,
          technicalSpecification,
          startWorkInBuyer,
          performingStaff,
          sparePath
        )
      );
      setFormLoader(false);
    } catch (error) {
      setFormLoader(false);
      return;
    }
  };

  return (
    <>
      <Alert
        setOpen={() => dispatcherMessage("CLOSE")}
        open={messageAlert.alert}
        title={`Информация по форме`}
        message={messageAlert.message}
        fn={(messageAlert.status === `REMOVE_CONTRACT` || messageAlert.status === "END_CONTRACT") && updateContact}
      />
      {dataPlace && (
        <div className="WindowsModal form">
          <form onSubmit={formik.handleSubmit} autoComplete="off" className="formContract">
            <div className="titlePreviewAssembly">
              <PreviewPlaceAssembly                
                setDataPlace={setDataPlace}
                data={dataPlace.data}
                addressPlace={dataPlace.addressPlace}
                idPlace={dataPlace.idPlace}
                namePlace={dataPlace.namePlace}
                description={dataPlace.description}
                selectCurrentMachine={selectCurrentMachine}
                setLoader={setLoader}
                useful={true}
              />
              <div className="controlForm">
                <Button
                  onClick={() => dispatcherMessage("END_CONTRACT")}
                  variant="contained"
                  color="success"
                  disabled={!dataContract.idContract}
                  fullWidth
                >
                  Завершить контракт
                </Button>
                <Button
                  onClick={() => dispatcherMessage("REMOVE_CONTRACT")}
                  variant="contained"
                  color="error"
                  disabled={!dataContract.idContract}
                  fullWidth
                >
                  Удалить Контракт
                </Button>
              </div>
            </div>
            <div className="formLoader">
              <MiniLoader opacity={formLoader} />
            </div>
            {currentMachine && !formLoader ? (
              <>
                <FieldFormContract
                  formik={formik}
                  allEmployee={allEmployee}
                  setAllEmployee={setAllEmployee}
                  autoCompleteContract={autoCompleteContract}
                />
                <div className="controlPlace">
                  <Button variant="contained" color="success" type="submit" style={{ margin: 5 }}>
                    Сохранить
                  </Button>
                  <Button
                    variant="contained"
                    onClick={() => setOpenFormContract({ open: false, idPlace: null })}
                    color="error"
                    style={{ margin: 5 }}
                  >
                    Отмена
                  </Button>
                </div>
              </>
            ) : (
              <h1>{!formLoader ? `выберете станок` : `${variantAnswer()}`}</h1>
            )}
          </form>
        </div>
      )}
    </>
  );
}
