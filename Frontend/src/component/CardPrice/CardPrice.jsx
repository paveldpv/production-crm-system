import React from 'react'
import './CardPrice.css'

export default function CardPrice({price}) {
   
  return (
    <ul className='cardPrice'>
      <li>
         <div>
            <p>Исполнитель: {price.performer.name}</p>            
            <p>Emali: {price.performer.email}</p>
            <p>Номер тел: {price.performer.phone}</p>
         </div>
      </li>
      <li>Цена : {price.price}</li>
      <br />
      {price.averageTime  &&  <li>Среднее время поставки : {price.averageTime} дн </li>}
    </ul>
  )
}
