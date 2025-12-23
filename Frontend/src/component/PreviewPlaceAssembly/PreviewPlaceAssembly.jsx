import { useState } from "react";
import axios from "axios";
import { url } from "../../config/config";

import { Modal } from "@mui/material";
import Dialog from "@mui/material/Dialog";
import DialogActions from "@mui/material/DialogActions";
import DialogTitle from "@mui/material/DialogTitle";
import Button from "@mui/material/Button";
import Tooltip from "@mui/material/Tooltip";

import GoogleIcon from "./../additional/GoogleIcon/GoogleIcon";
import PlaceAssembly from "../PlaceAssembly/PlaceAssembly ";
import ConstructorPlaceAssembly from "../ConstructorPlaceAssembly/ConstructorPlaceAssembly";

import "./PreviewPlaceAssembly.css";
//preview компонент для карты ппроизводтвеной площадки он вниз передает prop = preview = true in ConstructorPlaceAssembly

export default function PreviewPlaceAssembly({
  data = [],
  addressPlace,
  author,
  idPlace,
  namePlace,
  setPlaces,
  setLoader,
  description,
  selectCurrentMachine,
  useful,
  setDataPlace,
}) {
  
  const [openModal, setModal] = useState(false);
  const [openDialog, setOpenDialog] = useState(false);

  const removePlace = async (idPlace) => {
    setLoader(true);
    const response = await axios.post(url + "place/deleteplace", { idPlace });
    if (response.data) {
      const places = await axios.post(url + "place/getplaces");
      setPlaces(places.data);
      setOpenDialog(false);
      setLoader(false);
    } else alert(`problem to server`);
  };

  return (
    <>
      <div className="wrapperPlace">
        <div className="search">
          <GoogleIcon icon={`settings`} onClick={() => setModal(true)} color={"#32353b"} />
          <span className={`title ${namePlace.length > 11 && "smallTitle"}`}>{namePlace}</span>
          {!useful && <GoogleIcon icon={`delete_forever`} onClick={() => setOpenDialog(true)} />}
        </div>
        <div className="previewPlace">
          <ConstructorPlaceAssembly
            width={336}
            height={300}
            machine={data}
            scale={{ x: 0.5, y: 0.5 }}
            draggable={false}
            preview={true}
            clickOnMachine={selectCurrentMachine}
            
          />
        </div>
      </div>

      <Modal open={openModal} onClose={() => setModal(false)}>
        <div className="WindowsModal">
          <PlaceAssembly
            setDataPlace={setDataPlace}
            setModalOpen={setModal}
            place={data}
            namePlace={namePlace}
            addressPlace={addressPlace}
            idPlace={idPlace}
            setLoader={setLoader}
            description={description}
          />
        </div>
      </Modal>

      <Dialog open={openDialog} onClose={() => setOpenDialog(false)}>
        <DialogTitle id="alert-dialog-title">Вы действительн хотите удалить место сбокри ?</DialogTitle>
        <DialogActions>
          <Button onClick={() => setOpenDialog(false)} autoFocus>
            отмена
          </Button>
          <Button onClick={() => removePlace(idPlace)}>удалить</Button>
        </DialogActions>
      </Dialog>
    </>
  );
}
