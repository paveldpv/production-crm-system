import { useEffect, useState } from "react";
import MiniLoader from "../additional/MiniLoader/MiniLoader";
import FormViewFullInformation from "./FormViewFullInformation/FormViewFullInformation";
import $axios from "../../config/axios";

import { initialDataForm } from "../FieldFormContact/itialDataForm";

export default function ViewFullInformationHistoryContract({ idContract }) {
  const [dataHistoryContract, setDataHistoryContract] = useState(initialDataForm());
  const [loader, setLoader] = useState(true);
  useEffect(() => {
    $axios
      .post("historycontract/gethistory/getfullinformation", { idContract })
      .then((res) => {
        const {
          service,
          dateContract,
          executorInfo,
          buyerInfo,
          payment,
          technicalSpecification,
          startWorkInBuyer,
          employees,
          sparePath,
        } = res.data;

        setDataHistoryContract(
          initialDataForm(
            service,
            dateContract,
            executorInfo,
            buyerInfo,
            payment,
            technicalSpecification,
            startWorkInBuyer,
            employees,
            sparePath
          )
        );
        setLoader(false);
      })
      .catch((err) => console.log(err));
  }, [idContract]);
  

  return <>{loader ? <MiniLoader opacity={loader} /> : <FormViewFullInformation values={dataHistoryContract} />}</>;
}
