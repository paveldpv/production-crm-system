import { useEffect, useState } from "react";
import axios from "axios";
import { url } from "../../config/config";

import Loader from "./../../component/additional/Loader/Loader";
import Tooltip from "@mui/material/Tooltip";
import PlaceAssembly from "../../component/PlaceAssembly/PlaceAssembly ";
import PreviewPlaceAssembly from "../../component/PreviewPlaceAssembly/PreviewPlaceAssembly";
import { Modal } from "@mui/material";
import "./EditPlaceAssembly.css";

export default function EditPlaceAssembly() {
  const [places, setPlaces] = useState([]);
  const [modalOpen, setModalOpen] = useState(false);
  const [loader, setLoader] = useState(true);

  useEffect(() => {
    axios.post(url + "place/getplaces").then((res) => {
      setLoader(false);
      setPlaces(res.data);
    });    
  }, [modalOpen,loader]);

  return (
    <>
      <Loader opacity={loader} />
      {!loader && (
        <div>
          <div className="listPlaces">
            <Tooltip title={"добавить новый сборочный участок"}>
              <div
                className="addNew wrapperPlace"
                onClick={() => setModalOpen(true)}
              ></div>
            </Tooltip>
            {places.map((mapPlace) => (
              <PreviewPlaceAssembly
                key={mapPlace.idPlace}
                data={mapPlace.data}
                addressPlace={mapPlace.addressPlace}
                author={mapPlace.author}
                idPlace={mapPlace.idPlace}
                namePlace={mapPlace.namePlace}                
                setPlaces={setPlaces}
                setLoader={setLoader}
                description={mapPlace.description}
                useful={mapPlace.useful}
              />
            ))}
          </div>
          <Modal open={modalOpen} onClose={() => setModalOpen(false)}>
            <div className="WindowsModal">
              <PlaceAssembly setModalOpen={setModalOpen} setLoader={setLoader} />
            </div>
          </Modal>
        </div>
      )}
    </>
  );
}
