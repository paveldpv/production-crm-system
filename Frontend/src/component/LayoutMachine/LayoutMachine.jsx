import { Group, Transformer, Text } from "react-konva";
import { useEffect, useRef, useMemo, forwardRef } from "react";
import Machine from "./Machine/Machine";

import "./LayoutMachine.css";

const LayoutMachine = forwardRef(
  (
    {
      x,
      y,
      colors,
      draggable = true,
      id,
      width,
      height,
      isDragging,
      rotation,
      scaleX,
      scaleY,

      preview = false,
      onClick,
      onTransform,
      onDragStart,
      onDragEnd,
      changeColor,
      clickOnMachine,
      descriptionMachine,
      selectedMachine,

      onDargMove,
      description = [],

      hoverMachine,
    },
    ref
  ) => {
    const descriptionText = useMemo(() => {
      // полное описание буду передавть в стейт и отображать только при наведении на станок
      if (description.length === 0) return "";
      return description.reduce((text, element) => {        
        return `${text} \n ${element.placeholder} :\n ${element?.value}`;
      }, "");
    }, [description]);
    
    const numberMachine = useMemo(() => {
      //номер станка будет виден всегда
      if (!description) return "";
      const dataNumberMachine = description[0]; //в нулевом элементе находятся данные о номер станка

      return `Н.C => ${
        dataNumberMachine?.value.length < 5 ? dataNumberMachine?.value : dataNumberMachine?.value.slice(0, 4) + "..."
      }`;
    }, [description]);   

    const trRef = useRef(null);
    const machineRef = useRef(null);
    const strokeRef = useRef(null);

    const selected = id == selectedMachine;
    const crawlTransform = x >= 15 && x <= 500 && y >= 25 && y <= 560 && draggable; //разрешить трансформирование только в определном месте
    

    useEffect(() => {
      if (selected && preview) {
        strokeRef.current.opacity(0.5);
      } else {
        strokeRef.current.opacity(0);
      }

      if (!trRef || !machineRef) return;
      if (selected) {
        trRef.current.nodes([machineRef.current]);
        trRef.current.getLayer().batchDraw();

        trRef?.current?.anchorDragBoundFunc((oldPos, newPos, event) => {
          if (trRef.current.getActiveAnchor() === "rotater") {
            return newPos;
          }
          const dist = Math.sqrt(Math.pow(newPos.x - oldPos.x, 2) + Math.pow(newPos.y - oldPos.y, 2));
          if (dist > 10) {
            return newPos;
          }

          const closestX = Math.round(newPos.x / 20) * 20;
          const diffX = Math.abs(newPos.x - closestX);

          const closestY = Math.round(newPos.y / 20) * 20;
          const diffY = Math.abs(newPos.y - closestY);

          const snappedX = diffX < 10;
          const snappedY = diffY < 10;

          if (snappedX && !snappedY) {
            return {
              x: closestX,
              y: oldPos.y,
            };
          } else if (snappedY && !snappedX) {
            return {
              x: oldPos.x,
              y: closestY,
            };
          } else if (snappedX && snappedY) {
            return {
              x: closestX,
              y: closestY,
            };
          }
          return newPos;
        });
        trRef?.current.boundBoxFunc((oldBoundBox, newBoundBox) => {
          if (Math.abs(newBoundBox.width) > 400) {
            return oldBoundBox;
          }

          if (Math.abs(newBoundBox.height) > 200) {
            return oldBoundBox;
          }

          return newBoundBox;
        });
      }
    }, [width, selectedMachine]);

    const handlerMouseLeave =(e)=>{
      const container = e.target.getStage().container();
      container.style.cursor = "default";
      if (preview && !selected) {
        machineRef.current.to({ scaleX, scaleY, duration: 0.2 });
        descriptionText && hoverMachine(e, null);
      }
    }
    const handlerMouseEntry =(e)=>{
      descriptionText && preview && hoverMachine(e, descriptionText, { scaleX, scaleY }, rotation);
            const container = e.target.getStage().container();
            container.style.cursor = preview ? "pointer" : "grab";

            if (preview) {
              machineRef.current.to({
                scaleX: scaleX + 0.2,
                scaleY: scaleY + 0.2,
                duration: 0.5,
              });
            }
    }
    return (
      <Group opacity={selected ?1:0.81}>
        <Transformer
          opacity={crawlTransform ? (selected ? 1 : 0) : 0}
          ref={trRef}
          resizeEnabled={true}
          rotationSnaps={[0, 45, 90, 135, 180, 225, 270, 315, 360]}
          rotationSnapTolerance={20}
          borderEnabled={true}
          anchorFill={colors.fillBase}
          anchorCornerRadius={10}
          anchorStroke="black"
          padding={1}
          anchorSize={15}
          enabledAnchors={["middle-right", "bottom-center"]}
        />

        <Group
          opacity={isDragging ? 0.5 : 1}
          onClick={() => {
            onClick && onClick(id);
            clickOnMachine && clickOnMachine(id);
          }}
          rotation={rotation}
          ref={machineRef}
          id={id}
          scaleX={isDragging ? scaleX + 0.1 : scaleX}
          scaleY={isDragging ? scaleY + 0.1 : scaleY}
          draggable={draggable}
          x={x}
          y={y - 10}
          onMouseLeave={handlerMouseLeave}
          onMouseEnter={handlerMouseEntry}
          onDragMove={onDargMove && onDargMove}
          onDragStart={onDragStart}
          onDragEnd={onDragEnd}
          onDblClick={() => !preview && changeColor && changeColor(id)}
          onTransform={onTransform}
        >
          {((!preview && !crawlTransform) || descriptionMachine) && (
            <Text
              align="center"
              x={width / 4}
              y={-height / 2}
              fill="#ff9f"
              text={descriptionMachine || "Будет удален"}
              fontFamily="Comfortaa"
            />
          )}

          <Machine isDragging={isDragging} width={width} height={height} colors={colors} strokeRef={strokeRef}  />
          {descriptionText && (
            <Text
              listening={false}
              align="center"
              fontSize={18}
              x={width / numberMachine.length}
              y={height / 1.5}
              fill="#FAEBD7"
              text={numberMachine}
              fontFamily={"Comfortaa"}
            />
          )}
        </Group>
      </Group>
    );
  }
);
export default LayoutMachine;
