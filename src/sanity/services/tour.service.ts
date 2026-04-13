import { client } from '../client';
import {
  fetchTourByName,
  fetchAllTours,
  fetchToursByHolidayTypeByName,
} from '../queries/tourQueries';
import { Tour } from '../types/tour';

class TourService {
  async getTours() {
    return await client.fetch<Tour[]>(fetchAllTours);
  }
  async getTourByName(slug: string) {
    try {
      return await client.fetch<Tour[]>(fetchTourByName, { slug });
    } catch (error) {
      console.error('Error fetching tours:', error);
      return [];
    }
  }
  async getTourByHolidayType(slug: string) {
    try {
      return await client.fetch<Tour[]>(fetchToursByHolidayTypeByName, {
        slug,
      });
    } catch (error) {
      console.error('Error fetching tours:', error);
      return [];
    }
  }
}

export const tourService = new TourService();
