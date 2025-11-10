import { RADIUS } from "../constants";
import type { WedgeInstance } from "../types";
import { WedgePath } from "./WedgePath";

type PickerWheelProps = {
  wedgeData: WedgeInstance[];
  rotation: number;
  onSpinEnd: () => void;
};

export function PickerWheel({
  wedgeData,
  rotation,
  onSpinEnd,
}: PickerWheelProps) {
  return (
    <g
      className="transform-view origin-[50%_50%] transform-gpu"
      style={{
        transform: `rotate(${rotation}deg)`,
        transition: "transform var(--spin-duration) var(--ease-spin)",
      }}
      onTransitionEnd={onSpinEnd}
    >
      <g transform={`translate(${RADIUS}, ${RADIUS})`}>
        {wedgeData.map((wedge: WedgeInstance, i) => (
          <WedgePath key={i} wedge={wedge} />
        ))}
        {wedgeData.map(({ id, arcEnd: { x, y } }) => (
          <line
            key={id}
            x1={0}
            y1={0}
            x2={x}
            y2={y}
            stroke={"rgb(0,0,0)"}
            strokeWidth={0.3}
          />
        ))}
        <path
          d="M50,0 A50,50 0 1,0 -50,0 A50,50 0 1,0 50,0Z"
          fill="none"
          stroke="black"
          strokeWidth={0.3}
        />
      </g>
    </g>
  );
}
