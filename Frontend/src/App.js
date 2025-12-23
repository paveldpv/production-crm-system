//=======react-router-dom=======//
import { Route, Routes } from 'react-router-dom'
//=======import Componets=======//
import Layout from './Layout/Layout'
import About from './pages/About/About'
import Analystics from './pages/Analystics/Analystics'
import Carrier from './pages/Carrier/Carrier'
import Counterparty from './pages/Counterparty/Counterparty'
import DashBoard from './pages/DashBoard/DashBoard.jsx'
import Debts from './pages/Debts/Debts'
import Deliver from './pages/Deliver/Deliver'
import DrawingCatalog from './pages/DrawingCatalog/DrawingCatalog.jsx'
import HistoryOrders from './pages/HistoryOrders/HistoryOrders'
import Order from './pages/Order/Order'
import OtherOrder from './pages/OtherOrder/OtherOrder'
import PriceCounterparty from './pages/PrciceCouterparty/PriceCouterparty'
import ProductManager from './pages/ProductManager/ProductManager'
import QueryDetailInTelegram from './pages/QueryDetailInTelegram/QueryDetailInTelegram.jsx'
import ReportCard from './pages/ReportCard/ReportCard'
import SBdrawing from './pages/SBdrawing/SBdrawing'

import './App.css'

function App() {
	return (
		<div className='root'>
			<Routes>
				<Route path='/' element={<Layout />}>
					<Route exact path='' element={<DashBoard />} />
					<Route path='Counterparty' element={<Counterparty />} />
					<Route path='DrawingCatalog' element={<DrawingCatalog />} />
					<Route path='About' element={<About />} />
					<Route path='otherorder' element={<OtherOrder />} />
					<Route path='SBdrawing' element={<SBdrawing />} />
					<Route path='Order' element={<Order />} />
					<Route path='Analystics' element={<Analystics />} />
					<Route path='Debts' element={<Debts />} />
					<Route
						path='Analystics/prciecouterparty/:couterparty'
						element={<PriceCounterparty />}
					/>
					<Route path='HistoryOrders' element={<HistoryOrders />} />
					<Route path='ProductManager' element={<ProductManager />} />
					<Route path='Deliver' element={<Deliver />} />
					<Route path='Deliver/carrier/:carrier' element={<Carrier />} />
					<Route
						path='ProductManager/reportCard/:date'
						element={<ReportCard />}
					/>
					<Route
						path='Analystics/queryDetailInTelegram'
						element={<QueryDetailInTelegram />}
					/>
				</Route>
			</Routes>
		</div>
	)
}

export default App
