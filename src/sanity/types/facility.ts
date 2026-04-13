import { Image } from './common';

export interface Facility {
  _type: 'facility';
  slug: string;
  title: string;
  description: string;
  icon: Image;
}
