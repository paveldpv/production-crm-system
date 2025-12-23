import { Group, Line } from "react-konva";

export default function GridLine({  width, height, preview }) {
   const grid = new Array(60).fill(1);
   const stepGrid = preview ? 10 : 20;
  return (
    <>     
      {grid.map((el, index) => (
        <Group key={index} listening={false}>
          <Line
            points={[
              stepGrid,
              stepGrid + index * stepGrid,
              width + stepGrid,
              stepGrid + index * stepGrid,
            ]}
            opacity={0.025}
            stroke={preview ? `#32353b` : `#fedfaa`}
          />
          <Line
            points={[
              stepGrid + index * stepGrid,
              stepGrid,
              stepGrid + index * stepGrid,
              height + stepGrid,
            ]}
            opacity={0.025}
            stroke={preview ? `#32353b` : `#fedfaa`}
          />
        </Group>
      ))}
    </>
  );
}
