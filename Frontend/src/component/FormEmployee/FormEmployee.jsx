import { useEffect, useReducer, useRef, useState } from "react";
import uniqid from "uniqid";
import axios from "axios";
import $axios from "../../config/axios";
import { url } from "../../config/config";

import { Button, TextField } from "@mui/material";
import Checkbox from "@mui/material/Checkbox";
import MenuItem from "@mui/material/MenuItem";
import Select from "@mui/material/Select";
import GoogleIcon from "../additional/GoogleIcon/GoogleIcon";
import { phoneRegEx } from "./../../config/validationRegEx";

import "./FormEmployee.css";

export default function FormEmployee({ setModalOpen, redactEmployeeID, setEmployees, setRedactEmployeeID }) {
  const [previewPhoto, setPreviewPhoto] = useState();
  const [error, setError] = useState(false);
  const [onTelegram, dispatchOnTelegram] = useReducer((prev) => !prev, false);
  const [jobsTitle, setJobsTitle] = useState([]);
  const [jobTitle, setJobTitle] = useState(``);
  const [filePhoto, setFilePhoto] = useState(null);
  const nameRef = useRef(null);
  const surnameRef = useRef(null);
  const lastNameRef = useRef(null);
  const phoneRef = useRef(null);
  const emailRef = useRef(null);
  const IDTelegramRef = useRef(null);

  const birthdayRef = useRef(null);
  useEffect(() => {
    const detailEmployee = async () => {
      const [getAllJobTitle, detailEmployee] = await axios.all([
        $axios.post(`jobtitle/getall`),
        $axios.post(`employee/getemployeeonparams`, { id: redactEmployeeID }),
      ]);
      setJobsTitle(getAllJobTitle.data);
      const { IDTelegram, birthday, email, id, jobTitle, lastName, name, phone, surname, photo,allowNotify } =
        detailEmployee.data[0];
      setJobTitle(jobTitle);
      nameRef.current.value = name;
      surnameRef.current.value = surname;
      lastNameRef.current.value = lastName;
      phoneRef.current.value = phone;
      IDTelegramRef.current.value = IDTelegram;
      birthdayRef.current.value = birthday;
      emailRef.current.value = email;
      photo && setPreviewPhoto(url + photo);
		allowNotify && dispatchOnTelegram()
		
    };

    if (!redactEmployeeID) {
      $axios
        .post(`jobtitle/getall`)
        .then((res) => {
          setJobsTitle(res.data);
          res.data[0] && setJobTitle(res.data[0].id);
        })
        .catch((err) => console.log(err));
    } else {
      detailEmployee();
    }
  }, []);

  const uploadPhoto = async (e) => {
    setPreviewPhoto(URL.createObjectURL(e.target.files[0]));
    setFilePhoto(e.target.files[0]);
  };

  const submitEmployee = async () => {
    const dataEmployee = {
      id: redactEmployeeID || uniqid(),
      name: nameRef.current.value,
      surname: surnameRef.current.value,
      lastName: lastNameRef.current.value,
      phone: phoneRef.current.value,
      email: emailRef.current.value,
      IDTelegram: IDTelegramRef.current.value,
      jobTitle: jobTitle,
      birthday: birthdayRef.current.value,
      allowNotify: onTelegram,
    };

    if (
      !dataEmployee.name ||
      !dataEmployee.phone ||
      !phoneRegEx.test(dataEmployee.phone) ||
      (!dataEmployee.surname && onTelegram && !dataEmployee.IDTelegram)
    ) {
      setError(true);
      setTimeout(() => {
        setError(false);
      }, 1000);
      return;
    }

    const response = await $axios.post("employee/submitemployee", dataEmployee);
    if (response.data == `ok`) {
      const updateEmployees = await $axios.post(`employee/getallemployees`);
      setEmployees(updateEmployees.data);
      setRedactEmployeeID(null);
      setModalOpen(false);
    } else alert("error save data server");
    if (filePhoto) {
      const file = new FormData();
      file.append("photo", filePhoto, dataEmployee.id);
      const uploadPhoto = await $axios.post("employee/uploadphoto", file);
    }
    return;
  };

  return (
    <div className="WrapperFormEmployee">
      <div className="formEmployee">
        <div className="photoEmployee">
          <span>
            {previewPhoto ? (
              <>
                <img src={previewPhoto} loading="lazy" />
                <span className="removePhoto">
                  <GoogleIcon
                    icon={`delete`}
                    onClick={() => {
                      setPreviewPhoto(``);
                      setFilePhoto(null);
                    }}
                  />
                </span>
              </>
            ) : (
              <>
                <label className="photoEmployeePreview" htmlFor="photoEmployee">
                  <GoogleIcon icon={`face`} />
                  загрузить фото
                </label>
                <input
                  onChange={uploadPhoto}
                  className="inputfile"
                  type="file"
                  name=""
                  id="photoEmployee"
                  accept=".jpg"
                />
              </>
            )}
          </span>
          <span className="date">
            <label htmlFor="date-1"> дата рождения</label>
            <input type="date" name="" id="date-1" ref={birthdayRef} />
          </span>
        </div>
        <div className="inputEmployee">
          <TextField placeholder={`Имя`} autoComplete="off" inputRef={nameRef} error={error} />
          <TextField placeholder={`Фамилия`} autoComplete="off" inputRef={surnameRef} error={error} />
          <TextField placeholder={`Отчество`} autoComplete="off" inputRef={lastNameRef} />
          <TextField placeholder={`Номер телефона`} autoComplete="off" inputRef={phoneRef} error={error} />
          <div>
            <TextField
              error={onTelegram && error}
              placeholder={`ID телеграмма`}
              autoComplete="off"
              inputRef={IDTelegramRef}
            />
            <Checkbox
				 checked={onTelegram}
              onChange={dispatchOnTelegram}
              defaultValue={onTelegram}
              title="если активно то и указа ID телеграмма то сотруднику будут приходить уведомления о назначении станков в работу , поздравление др,новости компании ,изменения"
              sx={{ "& .MuiSvgIcon-root": { fontSize: 35 } }}
            />
            уведомлять в сообщениях
          </div>
          <TextField placeholder={`Электронная почта`} autoComplete="off" inputRef={emailRef} />

          <Select value={jobTitle} onChange={(e) => setJobTitle(e.target.value)}>
            {jobsTitle.map((el) => (
              <MenuItem title={el.description} value={el.id} key={el.id}>
                <div className="controlPanel">
                  {el.name} <GoogleIcon icon={el.icon} color={`#32353b`} />
                </div>
              </MenuItem>
            ))}
          </Select>
        </div>
      </div>
      <div className="controlPlace">
        <Button variant="contained" color="success" style={{ margin: 5 }} onClick={submitEmployee}>
          Сохранить
        </Button>
        <Button variant="contained" onClick={() => setModalOpen(false)} color="error" style={{ margin: 5 }}>
          Отмена
        </Button>
      </div>
    </div>
  );
}
