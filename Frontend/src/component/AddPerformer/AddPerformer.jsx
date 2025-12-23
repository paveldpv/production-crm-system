import { useContext, useState,useCallback,memo } from 'react'
import { NavLink } from 'react-router-dom'
import $axios from './../../config/axios'
import MemoTextInput from './../additional/MemoTextInput/MemoTextInput'

import moment from 'moment'
import uniqid from 'uniqid'

import Checkbox from '@mui/material/Checkbox'

import GoogleIcon from '../additional/GoogleIcon/GoogleIcon'

import { emailRegEx, phoneRegEx } from '../../config/validationRegEx'

import './AddPerformer.css'

import { LoaderContext } from '../../pages/Counterparty/Counterparty'

 function AddPerformer({
	open,
	initialID,
	initialPrice = ``,
	initialName = ``,
	initialPhone = ``,
	initialEmail = ``,
	initialKeyWord = ``,
	initialIdTelegram = ``,
	setCounterparty,
	keyTable,
}) {
	const checkPrice = initialPrice
	console.log(checkPrice)
	const [name, setName] = useState(initialName)
	const [phone, setPhone] = useState(initialPhone)
	const [email, setEmail] = useState(initialEmail)
	const [keyWords, setKeyWords] = useState(initialKeyWord)
	const [idTelegram, setIdTelegram] = useState(initialIdTelegram)
	const [createTable, setCreateTable] = useState(false)
	const [trackOrders, setTrackOrders] = useState(false)
	const [price, setPrice] = useState(``)

	const [erorr, setError] = useState(false)
	const setLoader = useContext(LoaderContext)
	const uploadFile = (e) => {
		e.preventDefault()
		if (e.target.files[0]) {
			setPrice(e.target.files[0])
			console.log(e.target.files[0].name)
		}
	}

	const submitPerformer = async () => {
		if (
			name.trim().length == 0 ||
			!phoneRegEx.test(phone) ||
			!emailRegEx.test(email)
		) {
			setError(true)
			setTimeout(() => {
				setError(false)
			}, 2000)
		} else {
			const newPerformer = {
				price: checkPrice,
				name,
				phone,
				email,
				keyWords: keyWords ? keyWords.split(` `).join(`|`) : ``,
				idTelegram,
				date: moment().format(`L`),
				id: initialID || uniqid(),
				keyTable: createTable && 'CREATE_NEW_TABLE',
				trackOrders,
			}
			
			
			setLoader(true)
			const newDataPerformers = await $axios.post(
				`addnewperformer`,
				newPerformer
			)
			setCounterparty(newDataPerformers.data)
			setLoader(false)
			open(false)

			if (price) {
				let formData = new FormData()
				formData.append('files', price, newPerformer.id)
				$axios.post('prices/addprice', formData).then((res) => {
					res.data ? alert(`прайс добавлен`) : alert(`ошибка добaвления прайса`)
					$axios.get(`performer`).then((data) => setCounterparty(data.data))
				})
			}
		}
	}

	const clearForm = () => {
		setName(``)
		setEmail(``)
		setIdTelegram(``)
		setKeyWords(``)
		setPhone(``)
	}

	const removePrice = async () => {
		try {
			await $axios.get(`price/removeprice?idPerformer=${initialID}`)
			let result = await $axios.get(`performer`)
			setCounterparty(result.data)
			if (result) open(false)
		} catch (error) {
			console.log(error)
		}
	}
	const removeTable = async () => {
		try {
			setLoader(true)
			const removeTableResult = await $axios.post('performer/remove_table', {
				id: initialID,
				keyTable: keyTable,
			})
			if (removeTableResult.data.successDeleteTable) {
				console.log(removeTableResult.data)
				$axios.get(`performer`).then((data) => setCounterparty(data.data))
				setLoader(false)
				open(false)
			} else {
				alert(removeTableResult.data.message)
				setLoader(false)
				open(false)
			}
		} catch (error) {
			console.log(erorr)
		}
	}

	const changeTrackStatusOrder = useCallback((e) => {
		if (e.target.checked) {
			setCreateTable(true)
			setTrackOrders(true)
		} else {
			setTrackOrders(false)
		}
	},[])
	const changeCreateGoogleSpreadSheet = (e)=>{
		if(e.target.checked){
			setCreateTable(true)
		}else{
			setCreateTable(false)
			setTrackOrders(false)
		}
	}
	return (
		<div>
			<div className='editHeader'>
				<span className='Header'>Добавить новго контрагента/исполнителя</span>
				<span onClick={() => open(false)}>
					<GoogleIcon icon={`close`} />
				</span>
			</div>
			<hr style={{ backgroundColor: `#fedfaa` }} />
			<div className='formCouterparty'>
				<ul>
					<li>
						{name || `имя *`}
						<MemoTextInput
							multiline={true}
							onChange={(e) => setName(e.target.value)}
							error={erorr}
							value={name}
						/>
					</li>
					<li>
						{phone || `номер телефона *`}
						<MemoTextInput
							multiline={true}
							type={`tel`}
							onChange={(e) => setPhone(e.target.value)}
							error={erorr}
							value={phone}
						/>
					</li>
					<li>
						{email || `электронная почта *`}
						<MemoTextInput
							multiline={true}
							type={`email`}
							onChange={(e) => setEmail(e.target.value)}
							error={erorr}
							value={email}
						/>
					</li>
					<li>
						ключевые слова
						<MemoTextInput
							multiline={true}
							onChange={(e) => setKeyWords(e.target.value)}
							value={keyWords}
						/>
					</li>
					<li>
						{idTelegram || `id телеграмма`}
						<MemoTextInput
							multiline={true}
							type={`number`}
							onChange={(e) => setIdTelegram(e.target.value)}
							value={idTelegram}
						/>
					</li>
					{!keyTable ? (
						<li className='tableChange'>
							<span>Вести таблицу</span>
							<ul className='tableChange_eventPanel'>
                <div>                  
									<span>если включен - то контрагенту будет высылаться электронная таблица со всеми заказами для него (таблица обновляется в режиме реального времени)</span>
                  <Checkbox
                    checked={createTable}
                    sx={{ '& .MuiSvgIcon-root': { fontSize: 35 } }}
                    onChange={changeCreateGoogleSpreadSheet}
                  />
                </div>
                <div>                  
									<span>
									отслеживать статус производства - в таблице будут поля для статуса каждой детали - информация в БД будет обновляться раз в пол часа'
									</span>
                  <Checkbox
									checked ={trackOrders}
                    sx={{ '& .MuiSvgIcon-root': { fontSize: 35 } }}
                    onChange={changeTrackStatusOrder}
                  />{' '}
                </div>
              </ul>
						</li>
					) : (
						<li className='tableChange'>
							таблица с заказами
							<span>
								<a
									href={`https://docs.google.com/spreadsheets/d/${keyTable}`}
									target='_blank'
								>
									<GoogleIcon icon='table_view' />
								</a>
								<GoogleIcon
									icon={'delete'}
									title={`удалить таблицу`}
									onClick={removeTable}
								/>
							</span>
						</li>
					)}
					{!checkPrice ? (
						<li>
							прайс
							<label htmlFor='file'>
								{price.name || (
									<GoogleIcon
										icon={`add`}
										onChange={(e) => setPrice(e.target.value)}
									/>
								)}
							</label>
							<input
								type='file'
								name='counterparty'
								id='file'
								className='inputfile'
								accept='.json'
								onChange={uploadFile}
							/>
						</li>
					) : (
						<div className='navlink price'>
							<NavLink to={`/Analystics/prciecouterparty/${initialID}`}>
								ПРАСЙС
							</NavLink>

							<span onClick={removePrice}>
								<GoogleIcon icon={`delete`} />
							</span>
						</div>
					)}
				</ul>
				<hr style={{ backgroundColor: `#fedfaa` }} />
				<div className='editHeader control'>
					<span onClick={submitPerformer}>
						сохранить
						<GoogleIcon icon={`save`} />
					</span>
					<span onClick={clearForm}>
						очисть форму
						<GoogleIcon icon={`clear_all`} />
					</span>
				</div>
			</div>
		</div>
	)
}
export default memo(AddPerformer)