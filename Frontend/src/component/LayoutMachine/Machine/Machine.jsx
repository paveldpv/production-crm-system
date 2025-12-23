import { Rect, RegularPolygon } from "react-konva";
import configMachine from "../ConfigMachine";
import { useMemo } from "react";

export default function Machine({ strokeRef, width, height, isDragging, colors}) {
   const paramsMachine = useMemo(() => configMachine(width, height), []);
  return (
    <>
      <Rect      
        x={-10}
        y={-20}
        ref={strokeRef}
        width={width + 20}
        height={height + 40}
        stroke="#2e7d32"
        strokeWidth={5}
        opacity={0}
        cornerRadius={5}
      />
      <Rect
        listening={false}
        shadowBlur={isDragging ? 20 : 0}
        fill={colors?.fillBase}
        width={paramsMachine.paramsBase.width}
        height={paramsMachine.paramsBase.height}
        y={paramsMachine.paramsBase.y}
        strokeWidth={2}
        stroke="#32353b"
      />
      <Rect
        listening={false}
        fill={colors?.fillCarrier}
        width={paramsMachine.paramsCarrier.width}
        height={paramsMachine.paramsCarrier.height}
        x={paramsMachine.paramsCarrier.x}
        y={paramsMachine.paramsCarrier.y}
        strokeWidth={2}
        stroke="#32353b"
      />
      <Rect
        listening={false}
        fill={colors?.fillGearBox}
        width={paramsMachine.paramsGearBox.width}
        height={paramsMachine.paramsGearBox.height}
        y={paramsMachine.paramsGearBox.y}
        strokeWidth={2}
        stroke="#32353b"
      />
      <Rect
        listening={false}
        fill={colors?.fillGearBox}
        width={paramsMachine.paramsGearBox.width}
        height={paramsMachine.paramsGearBox.height}
        y={paramsMachine.paramsGearBox.y}
        strokeWidth={2}
        stroke="#32353b"
      />
      <Rect
        listening={false}
        fill={colors?.fillTailstock}
        width={paramsMachine.paramsTailstock.width}
        height={paramsMachine.paramsTailstock.height}
        x={paramsMachine.paramsTailstock.x}
        y={paramsMachine.paramsTailstock.y}
        strokeWidth={2}
        stroke="#32353b"
      />
      <RegularPolygon
        listening={false}
        x={paramsMachine.paramsTailstock.x - 5}
        y={-paramsMachine.paramsTailstock.y / 2}
        sides={3}
        radius={7}
        rotation={-90}
        fill={colors?.fillTailstock}
        strokeWidth={2}
        stroke="#32353b"
      />
      <Rect
        listening={false}
        fill={colors?.fillHeadstock}
        width={paramsMachine.paramsHeadstock.width}
        height={paramsMachine.paramsHeadstock.height}
        y={paramsMachine.paramsHeadstock.y}
        strokeWidth={2}
        stroke="#32353b"
      />
      <Rect
        listening={false}
        fill={colors?.fillHeadstock}
        width={paramsMachine.paramsHeadstock.width / 10}
        height={paramsMachine.paramsHeadstock.height / 2}
        y={paramsMachine.paramsHeadstock.y / 2}
        x={paramsMachine.paramsHeadstock.width}
        strokeWidth={2}
        stroke="#32353b"
      />
      <Rect
        listening={false}
        fill={colors?.fillApron}
        width={paramsMachine.paramsApron.width}
        height={paramsMachine.paramsApron.height}
        x={paramsMachine.paramsApron.x}
        y={paramsMachine.paramsApron.y}
        strokeWidth={2}
        stroke="#32353b"
      />
    </>
  );
}
