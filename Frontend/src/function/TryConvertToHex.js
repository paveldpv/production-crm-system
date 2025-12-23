import converter from 'ral-hex-converter'

export const TryConvertToHex =(RAL)=>{
   let result =`#7E7B52`
   try {
      result=  converter.toHex(`RAL${RAL}`)
   } catch (error) {
      
   }
   return result
}

