export const variantAnswer=()=>{
   const listAnswer =[`Ща...`,`Загружаю...`,`Работаю...`,`Мутим ...`,`Сек...`,`Ща все будет..`,`хм...`]
   const  rand = Math.floor(Math.random() * listAnswer.length)
   return listAnswer[rand]
}