export type GeoJSONAdresses = {
  type: 'FeatureCollection';
  version: string;
  features: GeoJSONAddress[];
  attribution: string;
  licence: string;
  query: string;
  filters: {
    type: string;
  };
  limit: number;
};

export type GeoJSONAddress = {
  type: 'Feature';
  geometry: {
    type: 'Point';
    coordinates: [number, number];
  };
  properties: {
    label: string;
    score: number;
    housenumber: string;
    id: string;
    name: string;
    postcode: string;
    citycode: string;
    x: number;
    y: number;
    city: string;
    district?: string;
    context: string;
    type: string;
    importance: number;
    street: string;
    banId?: string;
  };
};
