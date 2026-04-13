import { Image } from './common';

export interface TrustPilotReview {
  trustPilotReviews: Review[];
}

export interface Review {
  _id: string;
  review: string;
  rating: number;
  title: string;
  details: {
    author: string;
    description: string;
    image: Image;
    createdAt: string;
  };
  bannerImage: Image;
  images: Image[];
  createdAt: string;
}
