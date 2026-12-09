export type ServerStatusType = {
  status: "ok";
  uptime: number;
  timestamp: number;
};

export type Earthquake = {
  id: string;
  magnitude: number | null;
  place: string | null;
  time: number;
  url: string;
};
