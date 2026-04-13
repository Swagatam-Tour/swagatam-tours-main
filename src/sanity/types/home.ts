import { Image } from './common';
export interface HomeStatistics {
  countriesServed: number;
  happyTravellers: number;
  serviceYears: number;
  tripsArranged: number;
  _key: string;
  _type: string;
}

export interface HomeType {
  _id: string;
  title: string;
  description?: string;
  descriptiond?: string;
  bannerImage: Image | null;
  statistics: HomeStatistics[] | null;
  clients: Image[] | null;
  awards: Image[] | null;
}

export default HomeType;
