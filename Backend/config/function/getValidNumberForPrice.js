const getValidNumberForPrice = (str = ``) => {
   if (!isNaN(Number(str[0]))) return str;
   let validName = str.trim().replace(` `,``).replace(/\(.+\)/,'').split(``);//убираем все пробелы и убираем все пометки со скобками
 
   while (isNaN(Number(validName[0])) && validName.length != 0) {
    
     validName.shift();
   }
   validName.reverse();
   while (isNaN(Number(validName[0])) && validName.length != 0) {
     validName.shift();
   }
   console.log(str);
   console.log(`valid`);
   return validName.length != 0 ? validName.reverse().join(``) : str;
 };
 
module.exports=getValidNumberForPrice