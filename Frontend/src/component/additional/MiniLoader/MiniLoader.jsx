import React from 'react'
import './MiniLoader.css'
export default function MiniLoader(props) {
  let opacity = props.opacity||false?`block`:`none`
  return (
    <span  className={`MiniLoader ${props?.className}`}  style={{display:`${opacity}`,...props.style}}></span>
  )
}
