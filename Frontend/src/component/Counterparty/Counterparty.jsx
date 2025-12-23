import React from "react";
import { useEffect, useState } from "react";
import axios from "axios";
import { url } from "../../config/config";
import GoogleIcon from "../../component/additional/GoogleIcon/GoogleIcon";
import moment from "moment";
import "./Counterparty.css";

import { NavLink } from "react-router-dom";

export default function Counterparty() {
  const [listPrice, setListPrice] = useState([]);

  useEffect(() => {
    axios
      .get(url + `performer?price=true`)
      .then((res) => setListPrice(res.data));
  }, []);

  return (
    <div className=" border">
      <div className="listPrices">
        <span className="title">цены</span>
        {listPrice.map((counterparty, index) => {
          return (
            <NavLink key={index} to={`prciecouterparty/${counterparty.id}`}>
              <div className="Button">
                <GoogleIcon icon={`list`} />
                {counterparty.name}
              </div>
            </NavLink>
          );
        })}
      </div>
    </div>
  );
}
