import { memo } from "react";

//=======import MUI=======//

import CardHeader from "@mui/material/CardHeader";
import Button from "@mui/material/Button";

//=======import component=======//
import GoogleIcon from "../additional/GoogleIcon/GoogleIcon";
import { getNumberAndName } from "../ImageList/ImageList";
//=======import modal image=======//
import ModalImage from "react-modal-image";
//=======import axios=======//
import $axios from "../../config/axios";
//=======import redux=======//
import { useDispatch } from "react-redux";
import { show_modal, sbDrawing } from "../../redux/actions";

function ImageListItem({ drawingItem, path, setOpenDialog, setPrices, setLoader, setSelectDetail }) {
  let dispatch = useDispatch();

  const searchPrices = async (name) => {
    setOpenDialog(true);
    let params = {
      nameDetail: getNumberAndName(name).name,
    };
    let prices = await $axios.post(`prices/search`, params);
    setPrices(prices.data);
    console.log(prices.data);
    setLoader(false);
  };

  const changeAmount = (e) => {
    
    // let dataDrawing = {
    //   name: e.target.getAttribute("data"),
    //   src: e.target.getAttribute("datasrc"),
    // };
    const dataDrawing = {
      name: drawingItem.name,
      src: drawingItem.src,
    };
    dispatch(show_modal(dataDrawing));
    setSelectDetail && setSelectDetail(dataDrawing.name);
  };

  return (
    <div className="imageListItemCard">
      <CardHeader
        avatar={<GoogleIcon icon={`price_check`} />}
        title={getNumberAndName(drawingItem.name).name}
        onClick={() => searchPrices(drawingItem.name)}
      />
      <ModalImage
        small={drawingItem.src}
        large={drawingItem.src}
        alt={
          !drawingItem.hasOwnProperty("sizeBearing")
            ? `${path}/${drawingItem.name} номер чертежа ${getNumberAndName(drawingItem.name).number}`
            : `${getNumberAndName(drawingItem.name).name}
           внешний диаметр ${drawingItem.sizeBearing.externalDiametr}
           внутрений диаметр ${drawingItem.sizeBearing.innerDiametr}
           высота ${drawingItem.sizeBearing.height}
           всего в данном узле ${drawingItem.amount} шт
          `
        }
      />
      <span className="MYUbutton">
        <Button
          variant="outlined"
          size="large"
          onClick={changeAmount}
          data={drawingItem.name}
          datasrc={drawingItem.src}
        >
          Добавить к заказу
        </Button>
      </span>
    </div>
  );
}
export default memo(ImageListItem);
