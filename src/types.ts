export type CityRange = {
  name: string;
  start: number;
  end: number;
};

export type Edge = {
  from: string;
  to: string;
  cost: number;
};


export type Graph = {
  [key: string]: { to: string; cost: number }[];
};
