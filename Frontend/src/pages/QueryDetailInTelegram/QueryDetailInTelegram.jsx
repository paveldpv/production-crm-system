import { useEffect, useState } from 'react'
import Loader from './../../component/additional/Loader/Loader'

export default function QueryDetailInTelegram() {
	const [loader, setLoader] = useState(true)
	useEffect(() => {
		setLoader(false)
	}, [])
	return (
		<div className='box'>
			<Loader opacity={loader} />
		</div>
	)
}
