import React, { useEffect, useState } from 'react'
//=======import style=======//
import './Basket.css'
//=======import componetn=======//
import MyModalBasket from '../additional/MyModalBasket/MyModalBasket'
import GoogleIcon from '../additional/GoogleIcon/GoogleIcon'

import { useDispatch, useSelector } from 'react-redux'

import { open_basket } from '../../redux/actions'

export default function Basket() {
	let dispatch = useDispatch()
	
	 const countOrder = useSelector(state=>state.onBasket.onBasket)
	return (
		<>
			<div
				className={countOrder.length > 0 ? `Basket amountOrder` : `Basket`}
				onClick={() => dispatch(open_basket())}
				dataamount={countOrder.length}>
				<GoogleIcon icon={`architecture`} />
				<span>заказ</span>
			</div>
			<MyModalBasket /> 
		</>
	)
}
