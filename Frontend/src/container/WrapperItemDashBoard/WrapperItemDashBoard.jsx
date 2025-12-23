import './WrapperItemDashBoard.css'

export default function WrapperItemDashBoard({title,children}) {
  return (
   <fieldset>
      <legend>{title}</legend>
      {children}
   </fieldset>
  )
}
