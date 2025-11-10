export type WedgeSpec = {
  id: number;
  content: string;
  color?: string;
  fraction?: number;
};

export type WedgeInstance = WedgeSpec & {
  color: string;
  fraction: number;
  arcStart: {
    x: number;
    y: number;
  };
  arcEnd: {
    x: number;
    y: number;
  };
  degStart: number;
  degEnd: number;
};

export type Coord = {
  x: number;
  y: number;
};
