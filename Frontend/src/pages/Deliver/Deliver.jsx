import React from 'react'
import GoogleIcon from '../../component/additional/GoogleIcon/GoogleIcon'
import { NavLink } from 'react-router-dom'


export default function Deliver() {
  return (
    <div className='box'>
      <NavLink to={`carrier/DHL`}>
         <span className='openSB'>
            <GoogleIcon icon={`trolley`} color={`#fedfaa`} />
            Деловые Линии
         </span>
      </NavLink>
    </div>
  )
}
