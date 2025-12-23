import Menu from '@mui/material/Menu'
import MenuItem from '@mui/material/MenuItem'

export default function ContextMenu({
	openMenu,
	titles = [],
	closeMenu,
	anchorEl,
	setSelectedCard,
}) {
	return (
		<Menu
			open={openMenu}
			onClose={() => {
				closeMenu(null)
				setSelectedCard(null)
			}}
			anchorEl={anchorEl}
		>
			{titles.map((el, index) => (
				<MenuItem key={index} onClick={el.function}>
					{el.title}
				</MenuItem>
			))}
		</Menu>
	)
}
