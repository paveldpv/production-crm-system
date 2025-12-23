import React from "react";
//=======import MUI=======//

import ImageList from "@mui/material/ImageList";
import ImageListItem from "@mui/material/ImageListItem";

import ModalImage from "react-modal-image";
import "./DrawingSB.css";

export default function DrawingSB({ detail }) {
  return (
    
    <div className="DrawingSB">
      <ImageList cols={2} gap={2} sx={{ height: "auto" }}>
        {detail.map((sbimage) => {
          return (
            <ImageListItem key={sbimage.name}>
              <ModalImage
                small={sbimage.src}
                large={sbimage.src}
                alt={sbimage.name}
                showRotate={true}
                hideDownload={true}
              />
              ;
            </ImageListItem>
          );
        })}
      </ImageList>
    </div>
  );
}
