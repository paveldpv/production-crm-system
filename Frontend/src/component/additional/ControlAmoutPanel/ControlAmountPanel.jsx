import { TextField } from "@mui/material";

export default function ControlAmountPanel({
  setAmount,
  add,
  subtract,
  amount,
  maxValue = 16,
  title,
}) {
  return (
    <div>
      <span>{title}</span>
      <hr />
      <div>
        <button
          className="calcButton"
          onClick={() => {
            setAmount((prev) =>
              prev != maxValue ? prev + 1 : (prev = maxValue)
            );
            add();
          }}
        >
          +
        </button>
        <TextField
          type={"number"}
          size="small"
          value={amount}
          onWheel={(e) => {
            setAmount((prev) =>
              e.deltaY < 0
                ? prev != maxValue ? prev + 1 : (prev = maxValue)
                : prev != 1
                ? prev - 1
                : (prev = 1)
            );
            e.deltaY < 0 ? add() : subtract();
          }}
        />
        <button
          className="calcButton"
          onClick={() => {
            setAmount((prev) => (prev != 1 ? prev - 1 : (prev = 1)));
            subtract();
          }}
        >
          -
        </button>
      </div>
    </div>
  );
}
