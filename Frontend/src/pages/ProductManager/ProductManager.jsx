import EditPlaceMachine from "../../container/EditPlaceAssembly/EditPlaceAssembly";
import GroupAssembly from "../../container/GroupAssembly/GroupAssembly";
import HistoryCreateMachine from "./../../container/HistoryCreateMachine/HistoryCreateMachine";
import PlaceAssembly from "./../../container/PlacesAssembly/PlacesAssembly";
import GoogleIcon from "./../../component/additional/GoogleIcon/GoogleIcon";

import Tabs from "@mui/material/Tabs";
import Tab from "@mui/material/Tab";
import { useState } from "react";

import './ProductManager.css'

export default function ProductManager() {
  const [value, setValue] = useState("place");
  const [tab, setTab] = useState(<PlaceAssembly />);
  
  const handleChange = (event, newValue) => {
    setValue(newValue);
    switch (newValue) {
      case `place`:
        setTab(<PlaceAssembly />);
        break;
      case `group`:
        setTab(<GroupAssembly />);
        break;
      case `history`:
        setTab(<HistoryCreateMachine />);
        break;
      case `editPlace`:
        setTab(<EditPlaceMachine />);//completed
        break;
      default:
        setTab(<PlaceAssembly />);
        break;
    }
  };

  return (
    <div className="box">
      <div className="tabs">
        <Tabs
        textColor="inherit"
          TabIndicatorProps={{
            sx: { backgroundColor: "#32353b", height: "2px" },
          }}
          value={value}
          onChange={handleChange}
          
        >
          <Tab
            value="place"
            icon={<GoogleIcon icon={`factory`} />}
            label={"производство"}
          />
          <Tab
            value="group"
            icon={<GoogleIcon icon={`manage_accounts `} />}
            label={"коллектив"}
          />
          <Tab
            value="editPlace"
            icon={<GoogleIcon icon={`border_right`} />}
            label={"сборочный участок"}
          />
          <Tab
            value="history"
            icon={<GoogleIcon icon={`work_history`} />}
            label={"история заказов"}
          />
        </Tabs>
        <hr />
      </div>
      {tab}
    </div>
  );
}
