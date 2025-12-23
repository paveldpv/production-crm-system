import { useState, useRef, useLayoutEffect, useMemo, useEffect } from "react";
//=======import MUI=======//
import Dialog from "@mui/material/Dialog";
//=======import component=======//
import MyModal from "../additional/MyModal/MyModal";
import CardPrice from "../CardPrice/CardPrice";
import ImageListItem from "./../ImageListItem/ImageListItem";
import GoogleIcon from "../additional/GoogleIcon/GoogleIcon";
//=======react-router-dom=======//
import { NavLink } from "react-router-dom";
//=======import Style=======//
import "./ImageList.css";
//=======import redux=======//
import { useDispatch } from "react-redux";

import { show_modal, sbDrawing } from "../../redux/actions";

import { throttle } from "./../../function/throttler";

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
  const [openDialog, setOpenDialog] = useState(false);
  const [loader, setLoader] = useState(true);
  const [prices, setPrices] = useState([]);
  const [scrollTop, setScrollTop] = useState(0);
  const [isScrolling, setIsScrolling] = useState(false);
  const [selectDetail, setSelectDetail] = useState(null);

  let dispatch = useDispatch();

  useLayoutEffect(() => {
    let timeoutScrollingID = null;
    const handleScroll = () => {
      setIsScrolling(true);

      const scrollTop = window.scrollY;
      setScrollTop(scrollTop);

      if (timeoutScrollingID) clearTimeout(timeoutScrollingID);

      timeoutScrollingID = setTimeout(() => {
        setIsScrolling(false);
      }, 500);
    };

    handleScroll();

    window.addEventListener("scroll", handleScroll);

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // const { startIndex, endIndex } = useMemo(() => {
  //   const rangeStart = scrollTop - heighthHeader;
  //   const rangeEnd = scrollTop - heighthHeader + containerHeight;

  //   let startIndex = Math.floor(rangeStart / itemHeight);
  //    let endIndex = Math.ceil(rangeEnd / itemHeight);

  //   startIndex = Math.max(0, startIndex * 4)
  //   //let endIndex = Math.min(data.length, startIndex + amountViewCard);
  //   endIndex = Math.min(data.length, endIndex * 4);

  //   return { startIndex, endIndex };
  // }, [scrollTop]);

  //console.table({ startIndex, endIndex });

  const openSBdrawing = () => {
    let dataSB = [{ data: data }, { path: path }];
    dispatch(sbDrawing(dataSB));
  };

  // const virtualData = data.slice(startIndex, endIndex);
  return (
    <>
      <Dialog open={openDialog} onClose={() => setOpenDialog(false)} maxWidth="xl">
        <div className="cardPriceTitle">цены на данную позицию</div>
        <div>
          <div className="dialogPrice">
            {prices.length != 0
              ? prices.map((price) => <CardPrice price={price} />)
              : `цен не найдено`}
          </div>
        </div>
      </Dialog>
      <NavLink to="/SBdrawing">
        <span className="openSB" onClick={openSBdrawing}>
          Открыть сборочный чертеж
        </span>
      </NavLink>
      {window.scrollY > 1000 && (
        <button className="upPageButton" onClick={() =>window.scrollTo({top:0,behavior:"smooth"})}>
          <GoogleIcon icon={"arrow_upward"} title={"вверх страницы"} />
        </button>
      )}

      <div className="imageListContainer" style={{ height: "100%" }}>
        {data.map((drawingItem, index) => {
          if (!/СБ/.test(drawingItem.name))
            return (
              <div key={index}>
                {!isScrolling ? (
                  <ImageListItem
                    path={path}
                    key={index}
                    drawingItem={drawingItem}
                    setLoader={setLoader}
                    setOpenDialog={setOpenDialog}
                    setPrices={setPrices}
                    setSelectDetail={setSelectDetail}
                  />
                ) : (
                  <div className="imageListItemCard" key={index}>
                    <div className="preLoaderCard">
                      <span>{getNumberAndName(drawingItem.name).name}</span>
                    </div>
                  </div>
                )}
              </div>
            );
        })}
      </div>

      <MyModal selectDetail={selectDetail} />
    </>
  );
}
