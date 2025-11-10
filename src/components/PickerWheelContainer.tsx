import { useEffect, useMemo, useRef, useState } from "react";
import { DEFAULT_WEDGE_COLORS, EXTRA_WHEEL_ROTATION } from "../constants";
import { PickerWheel } from "./PickerWheel";
import type { WedgeInstance, WedgeSpec } from "../types";
import { WheelBuilder } from "../helpers";
import WheelPointer from "./WheelPointer";

type PickerWheelComponentProps = {
  wedgeSpecs?: WedgeSpec[];
  isSpinning?: boolean;
  spin?: (result: WedgeInstance) => void;
  endSpin?: (result: WedgeInstance) => void;
};

const WHEEL_ORIENTATION = 90;

export default function PickerWheelContainer({
  wedgeSpecs = [],
  isSpinning = false,
  spin,
  endSpin,
}: PickerWheelComponentProps) {
  const [wheelRotation, setWheelRotation] = useState(0);
  const winner = useRef<WedgeInstance>(null);

  const wedgeData = useMemo(
    () => WheelBuilder.buildWedgeRenderData(wedgeSpecs, DEFAULT_WEDGE_COLORS),
    [wedgeSpecs]
  );

  // Start a spin (same logic previously inside handleSpin)
  function startSpin() {
    const stop = Math.random() * 360;
    const rotationEnd =
      (wheelRotation + EXTRA_WHEEL_ROTATION + stop + WHEEL_ORIENTATION) % 360;
    const winningWedge = wedgeData.find(
      (w) => rotationEnd >= w.degStart && rotationEnd <= w.degEnd
    );

    if (!winningWedge)
      throw new Error("Winning wedge not found, which should never happen");

    winner.current = winningWedge;
    setWheelRotation((prev) => prev + EXTRA_WHEEL_ROTATION + stop);
    spin?.(winningWedge);
  }

  function handleEndSpin() {
    if (!winner.current) return;
    endSpin?.(winner.current);
  }

  // Start spin when `isSpinning` transitions from false -> true
  const prevSpinning = useRef<boolean>(false);
  useEffect(() => {
    if (isSpinning && !prevSpinning.current) {
      startSpin();
    }
    prevSpinning.current = isSpinning;
    // We intentionally omit startSpin from deps since it reads state and
    // we only want to react to the prop transition.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isSpinning]);

  return (
    <div className="w-4/5 aspect-square flex items-center justify-center pt-[30px]">
      <div className="relative">
        <svg
          className="w-[800px] aspect-square"
          viewBox="0 0 100 100"
          xmlns="http://www.w3.org/2000/svg"
        >
          <PickerWheel
            wedgeData={wedgeData}
            rotation={wheelRotation}
            onSpinEnd={handleEndSpin}
          />
        </svg>
        <WheelPointer />
      </div>
      {/* Spin control moved to parent; pass an `isSpinning` flag from App */}
    </div>
  );
}
