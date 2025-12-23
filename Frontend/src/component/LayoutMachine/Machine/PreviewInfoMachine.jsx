import { Rect, Group, Text, Label } from "react-konva";
import { forwardRef, memo, useMemo } from "react";

const PreviewInfoMachine = forwardRef(({ previewInfoMachine }, ref) => {
  const sizeBlock = useMemo(() => {
    const amountString = previewInfoMachine?.split("\n")
    const longestWord = amountString?.sort((a, b) => b.length - a.length)[0];
    
    return {
      width: longestWord?.length * 6,
      height: 14*amountString?.length,
    };
  }, [previewInfoMachine]);
  console.log(previewInfoMachine);
  return (
    <>
      {previewInfoMachine && (
        <Group  ref={ref} x={-240} y={-240} >
          <Label />
          <Rect
            opacity={0.8}
            stroke={"#555"}
            strokeWidth={2}
            fill="#ddd"
            width={sizeBlock.width}
            height={sizeBlock.height}
            shadowColor="black"
            shadowBlur={5}
            shadowOffsetX={5}
            shadowOffsetY={5}
            shadowOpacity={0.2}
            cornerRadius={2}
          />
          <Text
            wrap="none"
            width={sizeBlock.width}
            height={sizeBlock.height}
            text={previewInfoMachine}
            align="left"
            stroke={"#555"}
            strokeWidth={1}
            fill="#ddd"
            padding={2}
          />
        </Group>
      )}
    </>
  );
});
export default memo(PreviewInfoMachine);
