import moment from 'moment'
import { useState } from 'react'

//import $axios from './../../config/axios'
//import axios from "axios";
import ModalImage, { Lightbox } from 'react-modal-image'

//import { url } from "../../config/config";

import ControlIcon from '../additional/ControlIcon/ControlIcon'
import MyModalEditORder from '../additional/MyModalEditOrder/MyModalEditORder'
import ControlPanelOrder from '../ControlPanelOrder/ControlPanelOrder'

import { getCurrentValidateSrc } from '../../function/getCurrentValidateSrc'
import { getNumberAndName } from '../../function/getNameOrNumber'

import './OrderList.css'

export default function OrderList(props) {
	let order = props.order
	let historyList = props.history
	let viewOrientation = props.viewOrientation
	let performer = props.order.performer

	const formattedDate = () => {
		if (historyList) {
			return moment(props.order.date).format('ll')
		}
		return moment(props.order.date, 'MM/DD/YYYY').format('ll')
		//return  moment(props.order.date,"MM/DD/YYYY").format("DD-MM-YYYY")
	}
	console.log(
		`format date = ${formattedDate()}        current date = ${props.order.date}`
	)
	const [openImage, setOpenImage] = useState(false)
	const [open, setOpen] = useState(false)

	const BGColorFromTrackingStatus = (status) => {
		switch (status) {
			case 'В заказе':
				return '#fbbf24'
			case 'В работе':
				return '#2563eb'
			case 'Готов':
				return '#2e7d32'
			case 'Проблемы':
				return '#c62828'

			default:
				return '#ffffff'
		}
	}
	//order.trackingStatus

	return (
		<>
			<MyModalEditORder
				open={open}
				setOpen={setOpen}
				setOrder={props.setOrder}
				order={props.order}
				redactAll={false}
			/>
			<ul className={props.order.urgent ? 'listOrder red' : 'listOrder'}>
				<li onClick={() => setOpenImage(true)}>
					{viewOrientation == 'module' ? (
						<ModalImage
							small={getCurrentValidateSrc(order.src)}
							large={getCurrentValidateSrc(order.src)}
							alt='чертеж отсутвует'
						/>
					) : (
						openImage && (
							<Lightbox
								large={getCurrentValidateSrc(order.src)}
								onClose={() => setOpenImage(false)}
							/>
						)
					)}

					{viewOrientation != 'module' && (
						<ControlIcon
							title={`показать чертеж`}
							icon={`image`}
							color={order.urgent ? `#c62828` : ``}
						/>
					)}
				</li>
				{order?.trackingStatus ? (
					<fieldset
          className='nameDetailInOrderList'
						style={{
							borderColor: BGColorFromTrackingStatus(order.trackingStatus),color:BGColorFromTrackingStatus(order.trackingStatus)
						}}
					>
						<legend >{order.trackingStatus}</legend>
						{getNumberAndName(props.order.order).name}
					</fieldset>
				) : (
					<li>{getNumberAndName(props.order.order).name}</li>
				)}

				<li>{props.order.amount}</li>
				<li>{formattedDate()}</li>
				<li>
					<ul>
						<li>{performer?.name}</li>
						<li>{performer?.phone}</li>
						<li>{performer?.email}</li>
					</ul>
				</li>
				<li>
					{!historyList ? (
						<ControlPanelOrder
							// removeOrder={removeOrder}
							setOpen={setOpen}
							order={props.order}
							setOrderList={props.setOrder}
						/>
					) : (
						<span>
							срок поставки:{' '}
							{props.order.deltaTime + `дн.` || `не отслеживался`}
						</span>
					)}
				</li>
			</ul>
			<hr />
		</>
	)
}
