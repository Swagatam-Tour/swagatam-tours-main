import { client } from '../client';
import {
  trustPilotQueries,
  trustPilotHolidayTypeQueries,
  trustPilotTourQueries,
  trustPilotDestinationQueries,
} from '../queries/trustPilotQueries';
import { TrustPilotReview } from '../types/trustPilot';

class TrustPilotService {
  async getTrustPilotReviews() {
    return await client.fetch(trustPilotQueries);
  }
  async getReveiwByHolidayType(slug: string) {
    try {
      return await client.fetch<TrustPilotReview[]>(
        trustPilotHolidayTypeQueries,
        { slug }
      );
    } catch (error) {
      console.error('Error fetching tours:', error);
      return [];
    }
  }
  async getReveiwByDestination(slug: string) {
    try {
      return await client.fetch<TrustPilotReview[]>(
        trustPilotDestinationQueries,
        { slug }
      );
    } catch (error) {
      console.error('Error fetching tours:', error);
      return [];
    }
  }
  async getReveiwByTour(slug: string) {
    try {
      return await client.fetch<TrustPilotReview[]>(trustPilotTourQueries, {
        slug,
      });
    } catch (error) {
      console.error('Error fetching tours:', error);
      return [];
    }
  }
}

export const trustPilotService = new TrustPilotService();
