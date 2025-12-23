import { Stage, Rect, Layer, Group } from "react-konva";
import { useCallback, useState, useRef, useEffect } from "react";
import { getRandomColor } from "../../function/getRandomColor";

import GridLine from "../additional/GridLine/GridLine";
import LayoutMachine from "../LayoutMachine/LayoutMachine";
import ShadowMachine from "./../LayoutMachine/Machine/ShadowMachine";
import PreviewInfoMachine from "../LayoutMachine/Machine/PreviewInfoMachine";

export default function ConstructorPlaceAssembly({
  amountMachine,
  setMachine,
  machine,
  width = 900,
  height = 623,
  scale = { x: 1, y: 1 },
  draggable = true,
  preview = false,
  clickOnMachine,
  descriptionMachine,
}) {
  const [selectedMachine, setSelectedMachine] = useState(`id`);
  const [moveShadowMachine, setMoveShadowMachine] = useState({ permit: false, width: 150, height: 60, rotation: 0 });
  // const [previewInfoMachine, setPreviewInfoMachine] = useState({ text: null, position: { x: null, y: null } });
  const [previewInfoMachine, setPreviewInfoMachine] = useState(null);
  const refShadow = useRef(null);
  const refPreviewInfoMachine = useRef(null);

  const handleDragStart = (e) => {
    const id = e.target.id();
    setMachine((prev) => prev.map((el) => ({ ...el, isDragging: id === el.id })));
  };

  const handleDragEnd = useCallback((e) => {
    const id = e.target.id();
    const coordinateX = Math.round(e.target.x() / 20) * 20;
    const coordinateY = Math.round(e.target.y() / 20) * 20;

    e.target.attrs.x = coordinateX;
    e.target.attrs.y = coordinateY;

    const crawlTransform = coordinateX >= 15 && coordinateX <= 500 && coordinateY >= 25 && coordinateY <= 555;

    setMachine((prev) =>
      prev.map((el) => {
        if (el.id != id) {
          return { ...el, isDragging: false };
        } else {
          return {
            ...el,
            crawlTransform,
            isDragging: false,
            service: {
              ...el.service,
              x: coordinateX,
              y: coordinateY,
              scaleX: crawlTransform ? el.service.scaleX : 1,
              scaleY: crawlTransform ? el.service.scaleY : 1,
              rotation: crawlTransform ? el.service.rotation : 0,
            },
          };
        }
      })
    );
    setMoveShadowMachine((prev) => ({ ...prev, permit: false }));
  }, []);

  const handlerMove = (e) => {
    refShadow?.current?.moveToBottom();
    const dataParams = machine.find((el) => el.id === e.target.id()).service;

    const [width, height, rotation] = [
      dataParams.width * dataParams.scaleX,
      dataParams.height * dataParams.scaleY,
      dataParams.rotation,
    ];

    setMoveShadowMachine({ permit: true, width, height, rotation });
    const coordinateX = Math.round(e.target.x() / 20) * 20;
    const coordinateY = Math.round(e.target.y() / 20) * 20;
    refShadow.current?.position({
      x: coordinateX,
      y: coordinateY,
    });
  };

  const handlerTransform = (e) => {
    const id = e.target.id();
    const CurrentScaleX = +e.target.getScale().x.toFixed(2);
    const CurrentScaleY = +e.target.getScale().y.toFixed(2);

    const rotation = Math.round(e.target.getRotation());

    setMachine((prev) =>
      prev.map((el) => {
        if (el.id != id) {
          return { ...el };
        } else {
          return {
            ...el,
            service: {
              ...el.service,
              rotation: rotation,
              scaleX: CurrentScaleX,
              scaleY: CurrentScaleY,
            },
          };
        }
      })
    );
  };

  const changeColor = (id) => {
    const randomColor = getRandomColor();
    setMachine((prev) =>
      prev.map((el) => {
        if (el.id != id) {
          return { ...el };
        } else {
          return {
            ...el,
            colors: {
              fillBase: randomColor,
              fillCarrier: randomColor,
              fillGearBox: randomColor,
              fillTailstock: randomColor,
              fillHeadstock: randomColor,
              fillApron: randomColor,
            },
          };
        }
      })
    );
  };

  const hoverMachine = useCallback((event, text, scale, rotation) => {
    if (!text) setPreviewInfoMachine(null);
    if (!refPreviewInfoMachine || !scale) return;

    let { x, y } = event.target.absolutePosition();

    const sizeMachine = {
      width: 150 * scale?.scaleX,
      height: 60 * scale?.scaleY,
    };

    x < 100 ? (x = x + sizeMachine.width / 1.5) : (x = x - 100);

    if (rotation === 90 || rotation === -90) {
      x = sizeMachine.height * 3;
    }
    if (y >= 150) y = 150;
    if (y < 20) y = 0;

    if (x <= 20) x = 0;
    if (x > 240) x = 0;

    setPreviewInfoMachine(text);

    setTimeout(() => {
      refPreviewInfoMachine.current?.to({
        x: x,
        y: y,
        duration: 0.3,
      });
    }, 100);

    
  }, []);

  return (
    <Stage width={width} height={height}>
      <Layer>
        <Group scale={scale}>
          <Rect stroke={`#fedfaa`} width={preview ? width : 500} height={preview ? height : 580} x={20} y={20} />
          {machine.map((el, index) => (
            <LayoutMachine
              hoverMachine={hoverMachine}
              description={el.description}
              onDargMove={handlerMove}
              descriptionMachine={descriptionMachine}
              preview={preview}
              id={el.id}
              x={el.service.x}
              y={20 + el.service.y}
              rotation={el.service.rotation}
              draggable={draggable}
              key={index}
              isDragging={el.isDragging}
              width={el.service.width}
              height={el.service.height}
              colors={el.colors}
              scaleX={el.service.scaleX}
              scaleY={el.service.scaleY}
              selectedMachine={selectedMachine}
              onDragStart={handleDragStart}
              onDragEnd={handleDragEnd}
              changeColor={changeColor}
              onTransform={handlerTransform}
              onClick={setSelectedMachine}
              clickOnMachine={clickOnMachine}
            />
          ))}
        </Group>
        <GridLine width={width} height={height} preview={preview} />
        <ShadowMachine
          rotation={moveShadowMachine.rotation}
          ref={refShadow}
          width={moveShadowMachine.width}
          height={moveShadowMachine.height}
          moveMachine={moveShadowMachine.permit}
        />
        <PreviewInfoMachine previewInfoMachine={previewInfoMachine} ref={refPreviewInfoMachine} />
      </Layer>
    </Stage>
  );
}
