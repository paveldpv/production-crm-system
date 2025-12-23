export const getPerformersCurrentOrders = (orders = []) => {
  let result = [];
  //let temp = new Set();

  orders.forEach((order,index) =>{
    if(result.length==0)result.push(order.performer)    
    if(!result.some(resultOrder =>resultOrder.id ==order.performer.id)) result.push(order.performer)
  })  
  // orders.map((order) => {
  //   delete order.performer.keyWords;
  //   delete order.performer.price;
  //   delete order.performer.date; //удаляю поля которые возможно будут изменены для контрагентов

  //   temp.add(JSON.stringify(order.performer));
  // });
  // temp.forEach((element) => {
  //   result.push(JSON.parse(element));
  // });
 // console.log(result);
  return result;
};
