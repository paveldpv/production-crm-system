import React from "react";

import { TextField } from "@mui/material";

export default function EditValuePrice({
  setPrice,
  setPriceCash,
  setPriceVAT,
  price,
  priceCash,
  priceVAT,
}) {
  return (
    <div className="infoPrice">
      <div className="infoContainer">
        <span>без ндс:</span>{" "}
        <TextField
          value={price || 0}
          type="number"
          onChange={(e) => setPrice(e.target.value)}
        />
      </div>
      <div className="infoContainer">
        <span>с НДС:</span>{" "}
        <TextField
          value={priceVAT || 0}
          type="number"
          onChange={(e) => setPriceVAT(e.target.value)}
        />
      </div>
      <div className="infoContainer">
        <span>цена:</span>{" "}
        <TextField
          value={priceCash || 0}
          type="number"
          onChange={(e) => setPriceCash(e.target.value)}
        />
      </div>
    </div>
  );
}
