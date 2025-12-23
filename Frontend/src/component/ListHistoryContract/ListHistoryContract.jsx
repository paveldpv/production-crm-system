import ElementHistoryContract from "./../ElementHistoryContract/ElementHistoryContract";
import './ListHistoryContract.css'

export default function ListHistoryContract({ data }) {
  return (
    <ul className="listHistoryContract">
      {data.map((dataContract, index) => (
        <ElementHistoryContract
          idHistory={dataContract.id}
          dateContract={dataContract.dateContract}
          employees={dataContract.employees}
          startWorkInBuyer={dataContract.startWorkInBuyer}
          payment={dataContract.payment}
          key={index}
          service={dataContract.service}
        />
      ))}
    </ul>
  );
}
