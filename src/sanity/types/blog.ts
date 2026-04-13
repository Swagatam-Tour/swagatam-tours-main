import { Image } from './common';

export interface BlogDetails {
  subHeading?: string | undefined;
  description: string[];
}

export interface Blog {
  title: string;
  slug: string;
  author: string;
  featured: boolean;
  publicationDate: string; // Date is typically represented as a string in ISO 8601 format
  mainDescription?: string; // Optional field, since it's not required in the schema
  bannerImage?: Image;
  contentImage: Image;
  blogDetails: BlogDetails[];
}
