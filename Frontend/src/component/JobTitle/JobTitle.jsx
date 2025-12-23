import { useState, useEffect, useReducer,useCallback } from "react";
import $axios from "../../config/axios";
import uniqid from "uniqid";

import { Tooltip } from "@mui/material";

import FormJobTitle from "../FomJobTitle/FormJobTitle";
import GoogleIcon from "../additional/GoogleIcon/GoogleIcon";


import "./JobTitle.css";

export default function JobTitle({ closeSetting, setLoader,setOpenAlert }) {
  const [jobsTittle, setJobsTitle] = useState([]);
  const [openForm, dispatchOpenForm] = useReducer((prev) => !prev, false);
  
  
  useEffect(() => {
    $axios
      .post("jobtitle/getall")
      .then((res) => setJobsTitle(res.data))
      .catch((err) => alert(JSON.parse(err)));
      
  }, [openForm]);

  const submitJobTitle = async (name, description, id, icon) => {
    setLoader(true);
    let submitJobTitle = {
      id: id || uniqid(name),
      name,
      description,
      icon,
    };
    try {
      const response = await $axios.post(`jobtitle/submitjobtitle`, {
        submitJobTitle,
      });
      if (response.data == `ok`) {
        const data = await $axios.post(`jobtitle/getall`);
        setJobsTitle(data.data);
        setLoader(false);
      }
    } catch (error) {
      console.log(error);
      setLoader(false);
    }
  };

  const removeJobTitle = async (id) => {    
    setLoader(true);
    try {
      const deleteResponse = await $axios.post(`jobtitle/deleteJobTitle`, {
        id,
      });      
      if (deleteResponse.data == `success`) {
        const data = await $axios.post(`jobtitle/getall`);
        setJobsTitle(data.data);
        setLoader(false);
      } else if (deleteResponse.data == `denied`) {          
        setLoader(false);
        setOpenAlert(true)
        //alert(`отказано  должность занята кем то из сотрудников `)
      }
    } catch (error) {
      console.log(error);
      setLoader(false);
    }
  };
  return (
    <>
    
      <div>
        <div className="titleJobTitle">
          <span>Добовление/изменение должностей</span>
          
          <span>
            <span className="openSB" onClick={() => closeSetting(false)}>
              <GoogleIcon icon={`undo`} color={"#fedfaa"} />
              Назад
            </span>
          </span>
        </div>

        <ul className="listJobTittle">
          {jobsTittle.map((el) => (
            <FormJobTitle
              name={el.name}
              description={el.description}
              currentIcon={el.icon}
              id={el.id}
              key={el.id}
              remove={removeJobTitle}
              submit={submitJobTitle}
            />
          ))}

          <Tooltip title={`добавить должность`}>
            <div className="addNew JobTitle " onClick={dispatchOpenForm}></div>
          </Tooltip>
          {openForm && (
            <FormJobTitle
              submit={submitJobTitle}
              closeFrom={dispatchOpenForm}
              isNewForm={true}
            />
          )}
        </ul>
      </div>      
    </>
  );
}
