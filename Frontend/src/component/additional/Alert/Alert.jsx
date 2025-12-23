import { forwardRef } from "react";
import Slide from "@mui/material/Slide";
import Dialog from "@mui/material/Dialog";
import DialogActions from "@mui/material/DialogActions";
import DialogContent from "@mui/material/DialogContent";
import DialogContentText from "@mui/material/DialogContentText";
import DialogTitle from "@mui/material/DialogTitle";
import { Button } from "@mui/material";
import GoogleIcon from "../GoogleIcon/GoogleIcon";

const Transition = forwardRef(function Transition(props, ref) {
  return <Slide direction="up" ref={ref} {...props} />;
});

export default function Alert({ open=false, setOpen, title, message, fn }) {
  return (
    <div>
      <Dialog  open={open} TransitionComponent={Transition} keepMounted onClose={() => setOpen()}>
        <DialogTitle>
          {title}
         {!fn &&  <GoogleIcon icon={`close`} onClick={() => setOpen()} />}
        </DialogTitle>
        <DialogContent>
          <DialogContentText id="alert-dialog-slide-description">{message}</DialogContentText>
        </DialogContent>
        {fn && (
          <DialogActions>
            <Button onClick={() => {
              fn(true)
              setOpen(false)
            }}>
              <GoogleIcon icon={`done`} />
              Подтвердить
            </Button>
            <Button onClick={() => {
               fn(false)
               setOpen(false)
            }}>
              <GoogleIcon icon={`close`} />
              Отмена
            </Button>
          </DialogActions>
        )}
      </Dialog>
    </div>
  );
}
