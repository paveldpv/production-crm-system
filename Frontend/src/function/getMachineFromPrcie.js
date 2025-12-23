 export const getMachineFromPrice=(price=[])=>{
   let machine = price.map(el=>{
      return el.position.unit.machine
   })
   return [...new Set(machine)]
   
}

