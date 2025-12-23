import { useEffect, useState } from "react";
import $axios from "./../../config/axios";

import { Modal } from "@mui/material";
import CardPlaceAssembly from "../../component/CardPlaceAssembly/CardPlaceAssembly";
import FormContract from "../../component/FormContract/FormContract";
import Loader from "./../../component/additional/Loader/Loader";

export default function PlacesAssembly() {
  const [places, setPlaces] = useState([]);
  const [loader, setLoader] = useState(true);
  const [openFormContract, setOpenFormContract] = useState({ open: false, idPlace: null });
  useEffect(() => {
    $axios.post("place/getplaces").then((res) => {
      setLoader(false);
      setPlaces(res.data);
    });
  }, []);
  return (
    <>
      <Loader opacity={loader} />
      <div className="box">
        {places.map((place) => (
          <CardPlaceAssembly
            idPlace={place.idPlace}
            addressPlace={place.addressPlace}
            namePlace={place.namePlace}
            key={place.idPlace}
            amountMachine={place.data.length}
            description={place.description}
            setOpenFull={setOpenFormContract}
          />
        ))}
      </div>
      <Modal open={openFormContract.open} onClose={() => setOpenFormContract({ open: false, idPlace: null })}>
        <>
          <FormContract
            setOpenFormContract={setOpenFormContract}
            idPlace={openFormContract.idPlace}
            setLoader={setLoader}
            loader={loader}
          />
        </>
      </Modal>
    </>
  );
}
