import { useState, useRef, useLayoutEffect, useMemo } from "react";
//=======import MUI=======//
import Grid from "@mui/material/Grid";
import CardHeader from "@mui/material/CardHeader";
import Button from "@mui/material/Button";
import Dialog from "@mui/material/Dialog";

//=======import modal image=======//
import ModalImage from "react-modal-image";
//=======import axios=======//
import $axios from "../../config/axios";
//=======import component=======//
import GoogleIcon from "../additional/GoogleIcon/GoogleIcon";
import MyModal from "../additional/MyModal/MyModal";
import CardPrice from "../CardPrice/CardPrice";
import ImageListItem from './../ImageListItem/ImageListItem'
//=======react-router-dom=======//
import { NavLink } from "react-router-dom";
//=======import Style=======//
import "./ImageList.css";
//=======import redux=======//
import { useDispatch } from "react-redux";
import { show_modal, sbDrawing } from "../../redux/actions";


export const getNumberAndName = (str = ``) => {
  if (/!/.test(str)) {
    let [number, name] = str.split(`!`);
    return {
      number: number,
      name: name,
    };
  }
  return {
    number: str,
    name: str,
  };
};

export default function ImalgeList({ data, path }) {
  console.log("🚀 ~ ImalgeList ~ data:", data.length);

  const amountViewCard = 16;
  const heighthHeader = 400;
  const containerHeight = 1600;
  const itemHeight = 400;

  const [openDialog, setOpenDialog] = useState(false);
  const [loader, setLoader] = useState(true);
  const [prices, setPrices] = useState([]);
  const [scrollTop, setScrollTop] = useState(0);

  const [prevSrcollTop, setPrevScrollTop] = useState(0);
  const [isScrolling, setIsScrolling] = useState(false);

  useLayoutEffect(() => {
    let timeoutScrollingID = null;
    const handleScroll = () => {
      setIsScrolling(true);
      const scrollTop = window.scrollY;
      setScrollTop(scrollTop);

      if (timeoutScrollingID) clearTimeout(timeoutScrollingID);

      timeoutScrollingID = setTimeout(() => {
        setIsScrolling(false);
      }, 200);
    };

    handleScroll();

    window.addEventListener("scroll", handleScroll);

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const { startIndex, endIndex } = useMemo(() => {
    const rangeStart = scrollTop - heighthHeader;
    const rangeEnd = scrollTop - heighthHeader + containerHeight;

    let startIndex = Math.floor(rangeStart / itemHeight);
    let endIndex = Math.ceil(rangeEnd / itemHeight);

    startIndex = Math.max(0, startIndex * 4);
    endIndex = Math.min(data.length, endIndex * 4);

    return { startIndex, endIndex };
  }, [scrollTop]);
  console.table({ startIndex, endIndex });
  let dispatch = useDispatch();

  const changeAmount = (e) => {
    let dataDrawing = {
      name: e.target.getAttribute("data"),
      src: e.target.getAttribute("datasrc"),
    };
    dispatch(show_modal(dataDrawing));
  };

  const openSBdrawing = () => {
    let dataSB = [{ data: data }, { path: path }];
    dispatch(sbDrawing(dataSB));
  };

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
  const virtualData = data.slice(startIndex, endIndex);
  return (
    <>
      <Dialog open={openDialog} onClose={() => setOpenDialog(false)} maxWidth="xl">
        <div className="cardPriceTitle">цены на данную позицию</div>
        <div>
          {/* <Fade in={loader}>
            <CircularProgress/>
          </Fade> */}
          <div className="dialogPrice">
            {prices.length != 0 ? prices.map((price) => <CardPrice price={price} />) : `цен не найдено`}
          </div>
        </div>
      </Dialog>
      <NavLink to="/SBdrawing">
        <span className="openSB" onClick={openSBdrawing}>
          Открыть сборочный чертеж
        </span>
      </NavLink>

      <Grid
        style={{ overflow: "hidden", height: (data.length / 4) * itemHeight }}
        container
        gap={1}
        spacing={{ xs: 2, md: 3 }}
        columns={{ xs: 4, sm: 8, md: 12 }}
      >
        {virtualData.map((drawingItem, index) => {
          if (!/СБ/.test(drawingItem.name))
            return (
              <Grid
                item
                container
                key={index}
                sx={{ maxWidth: 245, height: 440 }}
                display="flex"
                direction="column"
                justifyContent="space-between"
                alignItems="center"
                wrap="nowrap"
              >
                {!isScrolling ? (
                  <>
                    {" "}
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
                  </>
                ) : (
                  <div className="preLoaderCard"></div>
                )}
              </Grid>
            );
        })}
      </Grid>

      <MyModal />
    </>
  );
}
