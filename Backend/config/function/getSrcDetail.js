const fs = require('fs')
const url = require('../config')


const foundPath =(name, dir = './Public') => {
  let result
   let regName  = name.replace(/[\(\)\s]/g, "").split(``).join(`.*`);
   let re = new RegExp(regName, `i`);
   //[\(\)\s]/
   let filesOrFolders = fs.readdirSync(dir)
     
   for (let i = 0; i< filesOrFolders.length; i++) {
      let element = filesOrFolders[i]    
      if (re.test(element)) {         
         result = dir + `/` + element               

      } else if (fs.lstatSync(dir + `/` + element).isDirectory()) {        
        result =  foundPath(name, (dir + `/` + element))         
      }
      
      if(result){
         let regExPublic = new RegExp(`\.+[Public]`)
         result = result.replace(regExPublic,`static`)
         break
      }
      
   } 
  
   return result
}



module.exports = foundPath
