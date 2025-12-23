import Modal from "@mui/material/Modal";
import { memo } from "react";

function ModalViewList({ data, open, setOpen,typeData={description:`description`,value:'amount'} }) {
  return (
    <Modal open={open} onClose={() => setOpen(false)}>
      <div className="WindowsModal ">
        <ul className="previewParams">
          {data.map((el, index) => {
            return (
              <li key={index}>
                <span>{el[typeData.description]}</span>
                <span> {el[typeData.value]} шт</span>
              </li>
            );
          })}
        </ul>
      </div>
    </Modal>
  );
}
export default memo(ModalViewList);
