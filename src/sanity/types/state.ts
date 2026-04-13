import { Image } from './common';
import { Tour } from './tour';

export interface State {
  title: string;
  description: string;
  slug: string;
  image: Image;
  tag: string;
  galleryImages: Image[];
  country: string;
  region: string;
  countrySlug: string;
  featuredTours: Tour[];
  topVisit: Tour[];
  stateDetails: StateDetails;
  tourTag: string;
  topView: string;
  tours: Tour[];
  secondaBannerHeading: string;
  fourthBannerHeading: string;
  sixthBannerHeading: string;
  pdfFile: Image;
}

export interface StateDetails {
  timeVisit: string;
  capital: string;
  avgTemp: string;
  languages: string;
  area: string;
}
