import React from 'react'
import { useState, memo, useEffect } from 'react'
import { useParams } from 'react-router-dom'
import axios from 'axios'

import { url } from '../../config/config'

import PersonalPrice from '../PersonalPrice/PersonalPrice'
import MiniLoader from '../additional/MiniLoader/MiniLoader'

import Accordion from '@mui/material/Accordion'
import AccordionSummary from '@mui/material/AccordionSummary'
import ExpandMoreIcon from '@mui/icons-material/ExpandMore'
import AccordionDetails from '@mui/material/AccordionDetails'

function AccordionMachinePrices({ machine, unit, textSearch, flagNewDetail }) {
	const paramsUrl = useParams()

	let params = {
		machine: machine,
		unit: unit,
		IDPerformer: paramsUrl.couterparty,
		nameDetail: textSearch,
	}

	const [expanded, setExpanded] = useState(false)
	const [prices, setPrices] = useState([])
	const [loader, setLoader] = useState(true)
	const [flagDetail, setFlagDetail] = useState(false)

	useEffect(() => {
		setFlagDetail(unit === flagNewDetail.unit)
		setTimeout(() => {
			setFlagDetail(false)
		}, 4500)
	}, [flagNewDetail])

	const handleChange = panel => (event, isExpanded) => {
		setPrices([])
		setExpanded(isExpanded ? panel : false)
		axios.post(url + `prices/getprice/couterpartyprice`, params).then(res => {
			setPrices(res.data.priceData)
			setLoader(false)
		})
	}

	return (
		<Accordion
			expanded={expanded === 'panel1'}
			onChange={handleChange('panel1')}
			style={{ backgroundColor: `#32353b`, color: `#fedfaa` }}>
			<AccordionSummary expandIcon={<ExpandMoreIcon style={{ color: `#fedfaa` }} />}>
				<span className={`titleAccordion ${flagDetail && 'flickerText'}`}>{unit}</span>
			</AccordionSummary>
			<AccordionDetails>
				<MiniLoader opacity={loader} />
				<ul className='listPrice'>
					<li>номер</li>
					<li>чертеж</li>
					<li>редактирвоание</li>
					<li>цена</li>
					<li>чертеж</li>
				</ul>
				<hr />
				{prices.map((price, index) => (
					<PersonalPrice
						key={price._id}
						price={price.price}
						priceVAT={price.priceVAT}
						priceCash={price.priceCash}
						nameDetail={price.nameDetail}
						src={price.src}
						id={price._id}
						index={price.position.numberInSpec.length > 4 ? `-` : price.position.numberInSpec}
						setPrices={setPrices}
						params={params}
						initialNameDetail={price.initialNameDetail}
					/>
				))}
			</AccordionDetails>
		</Accordion>
	)
}
export default memo(AccordionMachinePrices)
