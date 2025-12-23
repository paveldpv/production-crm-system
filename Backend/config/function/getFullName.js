
//static/Чертежи станков/Станок 1м63/Каретка Каталог/1!163_04_192 [СБ] ЩИТОК.jpg
const getFullName =(src)=>{  
   let name = src.split(`/`)
   return name[name.length-1]
}
module.exports = getFullName