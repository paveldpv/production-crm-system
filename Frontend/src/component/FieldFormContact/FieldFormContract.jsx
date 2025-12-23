import { useState, memo } from "react";
import { FormikProvider } from "formik";

import FormDataRequisite from "./Content/FormDataRequisite";
import FormPayment from "./Content/FormPayment";
import FormSparePath from "./Content/FormSparePath";
import FormGeneralInfo from "./Content/FormGeneralInfo";
import FormPerformerStaff from "./Content/FormPerformerStaff";
import FormDateContract from "./Content/FormDateContract";
import FormTechnicalSpecification from "./Content/FormTechnicalSpecification";
import FormStartWorkInBuyer from "./Content/FormStartWorkInBuyer";
import FormDocuments from "./Content/FormDocuments";

import Tabs from "@mui/material/Tabs";
import Tab from "@mui/material/Tab";

import "./FieldFormContract.css";
export const initialPropsTabs = [
  {
    title: "Общая информация",
    value: `GeneralInfo`,
    icon:'info'
  },
  {
    title: "ЗИП и Доп.комплектация",
    value: `SparePath`,
    icon:'receipt_long'
  },
  {
    title: "Исполнители",
    value: `PerformerStaff`,
    icon:'person'
  },
  {
    title: "Технические характеристики",
    value: `TechnicalSpecification`,
    icon:'perm_data_setting'
  },
  {
    title: "Реквизиты",
    value: `Requisite`,
    icon:'request_quote'
  },
  {
    title: `Документы`,
    value: "Documents",
    icon:'description'
  },
];

function FieldFormContract({ formik, allEmployee, setAllEmployee, autoCompleteContract}) {
  const [valueTabs, setValueTabs] = useState(`GeneralInfo`);
  
  const changeTabs = (e, newValue) => {
    setValueTabs(newValue);
  };

  return (
    <FormikProvider value={formik}>
      <div className="titleInfo">
        <FormGeneralInfo
          handleChange={formik.handleChange}
          data={formik.values.service}
          value={`GeneralInfo`}
          error={formik.errors?.service}
        />
        <FormDateContract data={formik.values.dateContract} handleChange={formik.handleChange} />
        <FormPayment
          error={formik.errors?.payment}
          pathSaveValue={`payment.value`}
          data={formik.values.payment}
          handleChange={formik.handleChange}
          pathSaveType={`payment.selectType`}
        />
      </div>

      <div className="FormTabs">
        <div className="Tabs">
          <Tabs
            variant="scrollable"
            value={valueTabs}
            onChange={changeTabs}
            TabIndicatorProps={{
              sx: { backgroundColor: "#fedfaa", height: "2px" },
            }}
          >
            {initialPropsTabs.map((el, index) => (
              <Tab key={index} label={<span style={{ color: "#fedfaa" }}>{el.title}</span>} value={el.value} />
            ))}
          </Tabs>
        </div>

        <div className="tabsContent">
          <div className="oneTab">
            <FormStartWorkInBuyer
              data={formik.values.startWorkInBuyer}
              handleChange={formik.handleChange}
              value={valueTabs}
            />
            <div hidden={valueTabs !== "GeneralInfo"}>
              <label htmlFor="analysisContract" className="analysisContract">
                Добавьте файл для автозаполнения формы
              </label>
              <input
                type="file"
                accept="application/pdf, .docx , .doc"
                id="analysisContract"
                className="inputfile"
                onChange={autoCompleteContract}
              />
            </div>
          </div>

          <div className="twoTab">
            <FormSparePath
              data={formik.values.sparePath}
              handleChange={formik.handleChange}
              value={valueTabs}
              error={formik.errors.sparePath}
            />
          </div>

          <div className="threeTab">
            <FormPerformerStaff
              data={formik.values.performingStaff}
              handleChange={formik.handleChange}
              allEmployee={allEmployee}
              value={valueTabs}
            />
          </div>

          <div className="fourTab">
            <FormTechnicalSpecification
              error={formik.errors?.technicalSpecification?.params}
              data={formik.values.technicalSpecification}
              handleChange={formik.handleChange}
              value={valueTabs}
            />
          </div>

          <div className="fiveTab">
            <FormDataRequisite
              value={valueTabs}
              data={formik.values.buyerInfo}
              title={`Данные покупателя`}
              pathSave={`buyerInfo`}
              handleChange={formik.handleChange}
            />
            <FormDataRequisite
              value={valueTabs}
              data={formik.values.executorInfo}
              title={`Данные продовца`}
              pathSave={`executorInfo`}
              handleChange={formik.handleChange}
            />
          </div>
          <div className="sixTab">
            <FormDocuments value={valueTabs} data={formik.values.documents} formik={formik} />
          </div>
        </div>
      </div>
    </FormikProvider>
  );
}
export default memo(FieldFormContract);
