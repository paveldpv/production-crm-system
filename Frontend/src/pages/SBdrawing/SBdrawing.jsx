import { useMemo ,memo } from 'react';
//=======import Componets=======//
import ListNumberDetail from '../../component/ListNumberDetail/ListNumberDetail';
import DrawingSB from '../../component/DrawingSB/DrawingSB'
//=======import MUI=======//
import Grid from '@mui/material/Grid';
//=======import redux=======//
import {useSelector,useDispatch} from 'react-redux'
import './SBdrawing.css'

function SBdrawing() {
  
  const dataDrawing = useSelector(state=>state.sbDrawing.dataSBDrwaing)
  
  let path           = dataDrawing[1].path
  let drawingCatalog = dataDrawing[0].data
  let sbArray        = useMemo(()=>drawingCatalog.filter(detail=>/СБ/.test(detail.name)),[])
  let numberArray    = useMemo(()=>drawingCatalog.filter(detail=>!(/СБ/.test(detail.name))),[])
  
  
  return (
    <div className='box'>      
      <div className='SBdrawing' >
        <DrawingSB detail={sbArray}/>
        <ListNumberDetail detail={numberArray} path={path}/>
      </div>
      
    </div>
  )
}
export default memo(SBdrawing)