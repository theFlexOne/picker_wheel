import { RADIUS } from "../constants";
import type { WedgeInstance } from "../types";

export function WedgePath({
  wedge,
}: {
  wedge: WedgeInstance;
}): React.ReactNode {
  const handleClick = () => {
    // fill in click handler
  };

  return (
    <path
      data-id={wedge.id}
      d={`
        M 0 0
        L ${wedge.arcStart.x} ${wedge.arcStart.y}
        A ${RADIUS} ${RADIUS} 0 0 0 ${wedge.arcEnd.x} ${wedge.arcEnd.y}
        Z
        `}
      fill={wedge.color}
      onClick={handleClick}
    />
  );
}
