export type ServerHealthResponseType = {
  status: "ok";
  uptime: number;
  timestamp: number;
};

export type UsgsProperties = {
  mag: number | null;
  place: string | null;
  time: number;
  url: string;
};

export type Earthquake = {
  id: string;
  magnitude: number | null;
  place: string | null;
  time: number;
  url: string;
};

export type GeoJsonObject = {
  type: string;
  properties: UsgsProperties;
  id: string;
};

export type GeoJsonResponseType = {
  features: GeoJsonObject [];
};
