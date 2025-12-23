import { Rect } from "react-konva";
import { forwardRef } from "react";
const ShadowMachine = forwardRef(({ width, height, moveMachine,rotation}, ref) => {
  return (
    <>
      {moveMachine && (
        <Rect rotation={rotation} ref={ref} fill="#8F7B17" stroke="#CF6412" strokeWidth={3} dash={[20, 2]} width={width} height={height} />
      )}
    </>
  );
});
export default ShadowMachine;
