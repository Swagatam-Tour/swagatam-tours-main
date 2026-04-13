import { client } from '../client';
import {
  fetchHolidayTypeByName,
  fetchAllHolidayTypes,
} from '../queries/holidayTypeQueries';
import { HolidayType } from '../types/holidayType';

class HolidayTypeService {
  async getHolidayTypes() {
    return await client.fetch<HolidayType[]>(fetchAllHolidayTypes);
  }
  async getHolidayTypeByName(slug: string) {
    try {
      return await client.fetch<HolidayType[]>(fetchHolidayTypeByName, {
        slug,
      });
    } catch (error) {
      console.error('Error fetching tours:', error);
      return [];
    }
  }
}

export const holidayTypeService = new HolidayTypeService();
