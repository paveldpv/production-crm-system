import React from 'react'
import { useState,memo,useEffect} from 'react';
import {useParams} from 'react-router-dom'
import axios from 'axios';

import { url } from '../../config/config';

import AccordionMachinePrices from '../AccordionMachinePrices/AccordionMachinePrices';
import MiniLoader from './../additional/MiniLoader/MiniLoader'

import Accordion from '@mui/material/Accordion';
import AccordionSummary from '@mui/material/AccordionSummary'
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import AccordionDetails from '@mui/material/AccordionDetails';

import './AccordionUnitsPrice.css'


function AccordionUnitsPrices({machine,textSearch,flagNewDetail}) {

  
   const paramsUrl  = useParams()

   const [expanded, setExpanded]    = useState(false)
   const [loader,setLoader]         = useState(true)
   const [units,setUnits]           = useState([])
   const [flagDetail,setFlagDetail] = useState(false)

   useEffect(()=>{
      setFlagDetail(machine===flagNewDetail.machine)
      setTimeout(() => {
         setFlagDetail(false)
      }, 2500);
   },[flagNewDetail])

  const handleChange = (panel) => (event, isExpanded) => {
    setUnits([])
    setExpanded(isExpanded ? panel : false);
    let params ={
      machine,
      IDPerformer:paramsUrl.couterparty,
      nameDetail:textSearch
    }    
    axios.post(url+`prices/getprice/couterpartyprice`,params)
      .then(res=>{
         setUnits(res.data.unitData)
         setLoader(false)
      })
  };



  return (
   <Accordion expanded={expanded === 'panel1'} onChange={handleChange('panel1')}
   style={{backgroundColor:`#32353b`,color:`#fedfaa`}}>
       <AccordionSummary expandIcon={<ExpandMoreIcon style={{color:`#fedfaa`}}/>}>
          <span className={`titleAccordion ${flagDetail && "flickerText"}`} >{machine}</span>
       </AccordionSummary>
       <AccordionDetails>   
       <MiniLoader opacity={loader}/>          
         <div>           
            {units.map((unit,index)=>{
               return(
                  <div className='ListMachine' key ={index}>
                     <AccordionMachinePrices
                      machine={machine} 
                      unit={unit} 
                      textSearch={textSearch}  
                      flagNewDetail={flagNewDetail}
                      />                     
                  </div>
               )
            }) }
         </div>
       </AccordionDetails>      
   </Accordion>
  )
}
export default memo( AccordionUnitsPrices)