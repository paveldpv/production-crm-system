import React, { useEffect, useState } from 'react'
//=======import Style=======//
import './DrawingCatalog.css'
//=======import axios=======//
import $axios from './../../config/axios'
//=======import Componets=======//
import ImalgeList from '../../component/ImageList/ImageList'
//=======import MUI=======//
import FolderIcon from '@mui/icons-material/Folder'
//=======config=======//

//=======import component=======//
import GoogleIcon from '../../component/additional/GoogleIcon/GoogleIcon'
import FilterTextField from '../../component/FilterTextField/FilterTextField'
//=======import function=======//
import { searchFilter } from '../../function/searchFiltertoNumber'

export default function DrawingCatalog() {
	const [search, setSearch] = useState(``)
	const [data, setData] = useState({
		path: ``,
		files: [],
		isFolder: false,
	})
	const [parent, setParent] = useState()
	const [mapPanel, setMapPanel] = useState([])

	useEffect(() => {
		$axios.get(`exploer`).then((res) => {
			setData(res.data)
			console.log(res.data)
		})
	}, [])

	const clicHeandler = (event) => {
		event.preventDefault()
		setSearch(``)
		let path = event?.target?.attributes?.href?.value
		if (!path) return

		const arrPath = path.split('/')
		const currentNamePath = arrPath[arrPath.length - 1]
		const navElement = { name: currentNamePath, path, parent }

		const checkPathOnRepeater = mapPanel.some(
			(el) => el.name === currentNamePath
		)

		if (checkPathOnRepeater && mapPanel.length !== 1) {
			const indexSliceMapPanel = mapPanel.findIndex(
				(el) => el.name === currentNamePath
			)

			if (indexSliceMapPanel === 0) {
				console.log('prev')
				setMapPanel((prev) => [prev[0]])
			} else {
				setMapPanel((prev) =>
					prev.slice(indexSliceMapPanel - 1, prev.length - 1)
				)
			}
		} else {
			setMapPanel((prev) => [...prev, navElement])
		}

		$axios.get(`exploer?path=${path}`).then((res) => {
			let linkBack = res.data.path.split('/')
			linkBack.pop()
			setParent(linkBack.join(`/`))
			setData(res.data)
		})
	}

	return (
		<div className='box'>
			<div className='search'>
				{/* строка поиска               */}
				<div>
					<FilterTextField
						setSearch={setSearch}
						titleSearch={`поиск по текущему каталогу`}
						value={search}
					/>
					<ul className='navPanel'>
						{mapPanel.map((el, index) => (
							<li key={index} >
								{index + 1 === mapPanel.length ? (
									<span className='endElementNav' >{el.name}</span>
								) : (
									<a onClick={clicHeandler} href={el.path}>
										{el.name}
										{' > '}
									</a>
								)}
							</li>
						))}
					</ul>
				</div>

				{/* кнопка назад */}
				{!parent ? (
					``
				) : (
					<span
						className='prevPageExplorer'
						href={parent}
						onClick={clicHeandler}
					>
						<GoogleIcon icon={`undo`} color={`#fedfaa`} />
						назад
					</span>
				)}
			</div>
			<hr />

			{/* блок отрисовки */}
			{data.isCatalog ? (
				<ImalgeList data={searchFilter(data.files, search)} path={data.path} />
			) : (
				<div className={data.files.length > 10 ? 'moreTen' : ``}>
					{searchFilter(data.files, search).map((item) => {
						return (
							<li key={item.name}>
								<FolderIcon fontSize='large' className='icon' />
								<a href={data.path + `/` + item.name} onClick={clicHeandler}>
									{item.name}
								</a>
							</li>
						)
					})}
				</div>
			)}
		</div>
	)
}
