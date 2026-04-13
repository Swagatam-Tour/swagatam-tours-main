import { Image } from './common';
import { Facility } from './facility';
import { HolidayType } from './holidayType';
import { State } from './state';

export interface Tour {
  [x: string]: any;
  _type: 'tour';
  _id: string;
  title: string;
  slug: string;
  description: string;
  highlights: string[];
  featured: boolean;
  countrySlug: string;
  thumbnail: Image;
  images: GalleryImages[];
  state: State;
  category: string[];
  holidayType: HolidayType[];
  tripDetails: TripDetail[];
  tourRating: number;
  reviewsCount: number;
  tourTag: string;
  inclusions: string[];
  exclusions: string[];
  fetchTourByName: string[];
  thingsToKnow: string[];
}

export interface TripDetail {
  duration: string;
  tripBudget: number;
  facilities: Facility[];
  activities: number;
  transfers: number;
  hotels: number;
  itineary: Itinerary[];
  highlights: string[];
}

export interface Itinerary {
  description: string;
  stayDetail: string[];
  activityDetail: string[];
}

export interface GalleryImages {
  category?: string;
  image: Image | null;
  _key: string;
}
