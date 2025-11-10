import { useState } from "react";
import type { WedgeInstance, WedgeSpec } from "./types";
import PickerWheelContainer from "./components/PickerWheelContainer";

const testWedges: WedgeSpec[] = [
  {
    id: 1,
    content: "A",
    color: "red",
  },
  {
    id: 2,
    content: "B",
    color: "green",
  },
  {
    id: 3,
    content: "C",
    color: "blue",
  },
  {
    id: 4,
    content: "D",
    color: "orange",
  },
  {
    id: 5,
    content: "E",
    color: "yellow",
  },
];

function App() {
  const [spinResult, setSpinResult] = useState<WedgeInstance | null>(null);
  const [isSpinning, setIsSpinning] = useState(false);

  function endSpin(result: WedgeInstance) {
    setSpinResult(result);
    setIsSpinning(false); // re-enable the button / clear spinning flag
    console.log("result", result);
  }

  return (
    <div className="bg-slate-800 h-screen flex flex-col items-center justify-center relative">
      <div className="w-1/2 max-w-full max-h-full aspect-square grid place-items-center relative">
        <PickerWheelContainer
          wedgeSpecs={testWedges}
          isSpinning={isSpinning}
          endSpin={endSpin}
        />
      </div>
      <div className="mt-4">
        <button
          className="bg-slate-800 px-4 py-2 text-slate-100 rounded-md"
          onClick={() => setIsSpinning(true)}
          disabled={isSpinning}
        >
          {isSpinning ? "spinning..." : "spin"}
        </button>
      </div>
    </div>
  );
}

export default App;
