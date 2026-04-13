import { State } from './state';
import { Image, SwagatamSection } from './common';
import { Tour } from './tour';

export interface Country {
  _id: string;
  title: string;
  slug: string;
  description: string;
  image: null | Image;
  order: number;
  allListedtours: Tour[] | null;
  states: State[] | null;
  featuredTours: Tour[];
  exclusivePackages: Tour[];
  governmentTourPackages: Tour[];
  magicImage: Image;
  magicImageGallery: Image[];
  pdfFile: Image;
  swagatamSection: SwagatamSection;
  magicImageGalleryHeading: string;
  secondBannerHeading: string;
  thirdBannerHeading: string;
  seventhBannerHeading: string;
}
