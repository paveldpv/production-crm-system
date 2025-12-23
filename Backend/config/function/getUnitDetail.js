//static/Чертежи станков/Станок 1м63/Каретка Каталог/1!163_04_192 [СБ] ЩИТОК.jpg
const getUnitDetail =(src)=>{  
   let name = src.split(`/`)   
   return {
      machine:name[name.length-3] ,
      unit:/Каталог/.test(name[name.length-2])?name[name.length-2].replace(`Каталог`,``):'не найден каталог'
   }
}
module.exports = getUnitDetail