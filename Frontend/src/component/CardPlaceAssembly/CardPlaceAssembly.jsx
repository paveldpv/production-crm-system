import Tooltip from '@mui/material/Tooltip'
import GoogleIcon from './../additional/GoogleIcon/GoogleIcon'
import './CardPlaceAssembly.css'

export default function CardPlaceAssembly({
	addressPlace,
	namePlace,
	idPlace,
	amountMachine,
	description,
	setOpenFull,
}) {
	return (
		<div className='cardPlace'>
			<span className='learnMore'>
				<Tooltip title={`развернуть`}>
					<span>
						<GoogleIcon
							icon={`open_in_full`}
							color={`#fedfaa`}
							onClick={() => setOpenFull({ open: true, idPlace: idPlace })}
						/>
					</span>
				</Tooltip>
			</span>
			<ul>
				<li>Площадка : {namePlace}</li>
				<li>Адресс площадки : {addressPlace}</li>
				<li>Колиичество станков на площадке : {amountMachine}</li>
				{description && <li>{description}</li>}
			</ul>
		</div>
	)
}
