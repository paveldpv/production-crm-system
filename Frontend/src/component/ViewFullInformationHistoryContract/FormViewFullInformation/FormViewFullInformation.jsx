import { useMemo, useState } from "react";
import Tabs from "@mui/material/Tabs";
import Tab from "@mui/material/Tab";
import GoogleIcon from "../../additional/GoogleIcon/GoogleIcon";

import FormGeneralInfo from "../../FieldFormContact/Content/FormGeneralInfo";
import FormSparePath from "../../FieldFormContact/Content/FormSparePath";
import FormPerformerStaff from "../../FieldFormContact/Content/FormPerformerStaff";
import FormTechnicalSpecification from "../../FieldFormContact/Content/FormTechnicalSpecification";
import FormDataRequisite from "../../FieldFormContact/Content/FormDataRequisite";
import FormDocuments from "../../FieldFormContact/Content/FormDocuments";

import { initialPropsTabs } from "../../FieldFormContact/FieldFormContract";
import "./FormViewFullInformation.css";

export default function FormViewFullInformation({ values }) {
  const [tab, setTab] = useState(`GeneralInfo`);
  const changePerformingStaff = useMemo(
    () =>
      values.performingStaff.length===0 ? initialPropsTabs.filter((el) => el.value !== "PerformerStaff") : initialPropsTabs,
    [values]
  );

  
  return (
    <div className="containerFormHistoryContract" >
      <Tabs
        orientation="vertical"
        value={tab}
        onChange={(e, selectTab) => setTab(selectTab)}
        TabIndicatorProps={{
          sx: { backgroundColor: "#fedfaa", height: "2px" },
        }}
      >
        {changePerformingStaff.map((dataTab, index) => (
          <Tab key={index} value={dataTab.value} label={<GoogleIcon title={dataTab.title} icon={dataTab.icon} />} />
        ))}
      </Tabs>
      <div className="itemTabs">
        <FormGeneralInfo value={tab} data={values.service}  />
        <FormSparePath value={tab} data={values.sparePath}  />
        {values?.performingStaff.length != 0 && (
          <FormPerformerStaff value={tab} data={values.performingStaff}  />
        )}
        <FormTechnicalSpecification value={tab} data={values.technicalSpecification} />
        <FormDataRequisite value={tab} data={values.buyerInfo}  title={'Данные покупателя'} />
        <FormDataRequisite value={tab} data={values.executorInfo}  title={'Данные продовца'}  />
        <FormDocuments value={tab} data={values.documents} disableInput={true} />
      </div>
    </div>
  );
}
