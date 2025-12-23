import {memo} from 'react'
import moment from 'moment'

 function FormDateContract({  handleChange, data }) {
  // console.log(data);
  return (
    <fieldset className='wrapperDateContract' >
      <legend>Сроки</legend>
      <div className='dateContract'>
        {data.map((el, index) => {
          return (
            <fieldset key={index}>
              <legend>{el.placeholder}</legend>
              <div className='dateInfo'>
                <input type="date" value={moment(el.value).format('yyyy-MM-D')} name={`dateContract.${index}.value`} onChange={handleChange} />
                {el.value && (
                  <span >
                    {new Intl.DateTimeFormat("ru", {
                      weekday: "short",
                      year: "2-digit",
                      month: "long",
                      day: "numeric",
                    }).format(new Date(el.value))}
                  </span>
                )}
              </div>
            </fieldset>
          );
        })}
      </div>
    </fieldset>
  );
}
export default memo(FormDateContract)