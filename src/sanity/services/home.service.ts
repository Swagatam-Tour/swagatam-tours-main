import { client } from '../client';
import { fetchHomeDetails } from '../queries/homeQueries';
import { HomeType } from '../types/home';

class HomeService {
  async getHomeDetails() {
    return await client.fetch<HomeType[]>(fetchHomeDetails);
  }
}

export const homeService = new HomeService();
