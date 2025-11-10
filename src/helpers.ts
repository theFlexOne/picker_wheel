import clsx, { type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import { RADIUS } from "./constants";
import type { Coord, WedgeInstance, WedgeSpec } from "./types";

function calculateDefaultFraction(wedgeSpecs: WedgeSpec[]): number {
  const { fractionReserved, defaultWedgeCount } = wedgeSpecs.reduce(
    (acc, cur) => {
      if (cur.fraction) {
        acc.fractionReserved += cur.fraction;
      } else {
        acc.defaultWedgeCount += 1;
      }
      return acc;
    },
    { fractionReserved: 0, defaultWedgeCount: 0 }
  );
  return (1 - fractionReserved) / defaultWedgeCount;
}

function calculateWedgeArcEnd(
  fraction: number,
  degOffset = 0,
  radius = RADIUS
): [number, number] {
  const TAU = 2 * Math.PI;
  const straightUpAngle = Math.PI / 2;

  const startAngle = straightUpAngle + degToRad(degOffset);

  const theta = startAngle - TAU * fraction;

  const x = radius * Math.cos(theta);
  const y = radius * Math.sin(theta) * -1;

  return [x, y];
}

function buildWedgeRenderData(
  wedges: WedgeSpec[],
  colorList: string[]
): WedgeInstance[] {
  const defaultFraction = calculateDefaultFraction(wedges);
  let offsetDeg = 0;
  return wedges.map((wedge, i) => {
    const color = wedge.color || colorList[i % colorList.length];
    const fraction = wedge.fraction || defaultFraction;

    const degStart = offsetDeg;
    const degEnd = offsetDeg + fractionToDeg(fraction);

    const arcStart = calculateArcCoordAtDeg(offsetDeg);
    const arcEnd = calculateArcCoordAtDeg(offsetDeg + fractionToDeg(fraction));

    offsetDeg += fractionToDeg(fraction);

    return {
      id: wedge.id,
      content: wedge.content,
      color,
      fraction,
      arcStart,
      arcEnd,
      degStart,
      degEnd,
    };
  });
}

function fractionToDeg(fraction: number) {
  return 360 * fraction;
}

function calculateArcCoordAtDeg(deg: number, radius = RADIUS): Coord {
  const theta = degToRad(deg);
  const x = radius * Math.cos(theta);
  const y = radius * Math.sin(theta) * -1;
  return { x, y };
}

function rotatePoint(
  x: number,
  y: number,
  deg: number,
  cx = 0,
  cy = 0
): [number, number] {
  const rad = (deg * Math.PI) / 180;
  const cos = Math.cos(rad);
  const sin = Math.sin(rad);

  const dx = x - cx;
  const dy = y - cy;

  const xRot = cx + dx * cos + dy * sin;
  const yRot = cy - dx * sin + dy * cos;

  return [xRot, yRot];
}

function degToRad(deg: number) {
  return (deg * Math.PI) / 180;
}

export function round(n: number, precision = 2) {
  return Math.round(n * 10 ** precision) / 10 ** precision;
}

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}
export class WheelBuilder {
  static buildWedgeRenderData(wedges: WedgeSpec[], colorList: string[]) {
    return buildWedgeRenderData(wedges, colorList);
  }

  static calculateDefaultFraction(wedgeSpecs: WedgeSpec[]) {
    return calculateDefaultFraction(wedgeSpecs);
  }

  static calculateWedgeArcEnd(fraction: number) {
    return calculateWedgeArcEnd(fraction);
  }

  static rotatePoint(x: number, y: number, deg: number, cx = 0, cy = 0) {
    return rotatePoint(x, y, deg, cx, cy);
  }
}
