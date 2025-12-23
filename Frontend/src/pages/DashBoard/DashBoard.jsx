import DashBirthdayMount from "../../component/DashBoard/DashBirthdayMount/DashBirthdayMount"
import DashBoardContractManager from "../../component/DashBoard/DashBoardContractManager/DashBoardContractManager"
import DashDeliveries from "../../component/DashBoard/DashDeliveries/DashDeliveries"
import DashRecentOrder from "../../component/DashBoard/DashRecentOrder/DashRecentOrder"
import './DashBoard.css'
export default function DashBoard() {
  return (
    <div className="box">
      <div className="columDashBoard">
        <DashBoardContractManager/>
          <DashRecentOrder/>
        <div className="rowDashBoard">
          <DashDeliveries/>
        <DashBirthdayMount/>
        </div>
      </div>
    </div>
  )
}
