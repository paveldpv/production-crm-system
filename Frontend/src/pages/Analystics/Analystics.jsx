import React from 'react'
import { NavLink } from 'react-router-dom'
import GoogleIcon from '../../component/additional/GoogleIcon/GoogleIcon'
import Counterparty from '../../component/Counterparty/Counterparty'
import './Analystics.css'

export default function Analystics() {
	return (
		<div className='box'>
			<div className='wrapper'>
				<Counterparty />
				<div className='statistic border listPrices'>
					<span className='title'>Запросы на детали</span>
					<NavLink to={'/Analystics/queryDetailInTelegram'}>						
						<div className={"Button"}>
							<GoogleIcon icon={'reviews'}></GoogleIcon>перейти
						</div>
					</NavLink>
				</div>
			</div>
		</div>
	)
}
