import MenuItem from "@mui/material/MenuItem";
import Select from "@mui/material/Select";
import GoogleIcon from "../additional/GoogleIcon/GoogleIcon";

const initialDataIcons = [`work_history`,`fitness_center`,`vpn_key`,`settings`,`sentiment_very_dissatisfied`,`build`,`settings_suggest`,`brush`,`attach_money`,`construction`,`engineering`,`smartphone`,`computer`]

export default function SelectorListIcon({setIcon,icon}) {
  return (
    <Select
    defaultValue={icon}
    onChange={(e)=>setIcon(e.target.value)}
      autoWidth={true}
      size="small"
    >
      {initialDataIcons.map((icon,index)=><MenuItem value={icon} key={index}><GoogleIcon icon={icon}/></MenuItem>)}
      
    </Select>
  );
}
