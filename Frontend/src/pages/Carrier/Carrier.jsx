import React from 'react'
import { NavLink } from 'react-router-dom'
import { useEffect,useState } from 'react'
import axios from 'axios'
import {url} from './../../config/config'

import GoogleIcon from '../../component/additional/GoogleIcon/GoogleIcon'
import CarrierCard from '../../component/CarrierCard/CarrierCard'
import Loader from './../../component/additional/Loader/Loader'

export default function Carrier() {
  const [currentCarrier,setCurrentCarrier]=useState([])
  const [loader,setLoader]=useState(true)
  
  useEffect(()=>{
    let params={
      carrier:"DHL",
      params:{}
    }
    axios.post(url+"getgooods",params).then((res)=>{
      console.log(res.data)
      setCurrentCarrier(res.data)
      setLoader(false)
    })
    .catch(err=>console.log(err))
  },[])

  if(currentCarrier.length==0 && loader==false){
    return (
      <div className='box'>
        <Loader opacity={loader}/>
        <h1>нет активных заявок на доставку</h1>
      </div>
    )
  }
  
  return (
    <div className='box'>      
    <Loader opacity={loader}/>
        <div>
          <NavLink to="/Deliver">
              <span className='openSB' style={{color:`#fedfaa`}}>
                <GoogleIcon icon={`undo`} color={`#fedfaa`}/>
                Назад
             </span>
          </NavLink>
        </div>
        <br /><br />
        <div className='performers '>
        {
        currentCarrier.map((order,index)=><CarrierCard key={index} 
        sender={order.sender}
        receiver ={order.receiver}
        freight ={order.freight}
        stateDate={order.stateDate}
        stateName={order.stateName}
        isPaid={order.isPaid}
        orderId={order.orderId}
        orderDates={order.orderDates}

        />)}
        </div>      
    </div>
  )
}
