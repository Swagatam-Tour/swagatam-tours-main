import { Image } from './common';
import { Tour } from './tour';

export interface HolidayType {
  _type: 'holidayType';
  _id: string;
  title: string;
  slug: string;
  description: string;
  displayImage: Image;
  order: number;
  tag?: string; // Optional field, as it's not required
  featuredTours: Tour[] | null;
  firstBannerHeading: string | undefined;
  secondBannerHeading: string | undefined;
}
