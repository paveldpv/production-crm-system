import MemoTextInput from "../additional/MemoTextInput/MemoTextInput"
import './FilterHistoryContract.css'


export default function FilterHistoryContract({setDataHistoryMachine}) {
  return (
    <fieldset >
      <legend>Поиск по истории</legend>
      <div className="wrapperFilterHistoryContract">
        <fieldset>
          <legend>по номеру станка</legend>
        </fieldset>
        <fieldset>
          <legend>по тех.параметру</legend>
        </fieldset>
        <fieldset>
          <legend>по реквизитам</legend>
        </fieldset>
      </div>
      <button>искать</button>
    </fieldset>
  )
}
