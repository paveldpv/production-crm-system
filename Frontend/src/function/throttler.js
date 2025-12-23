export const throttle = (fn, throttleTime) => {
   let isThrottled = false

   return function() {
       if (isThrottled) return

       fn.apply(this, arguments)

       isThrottled = true
       
       setTimeout(function() {
           isThrottled = false
       }, throttleTime)

   }
};


