import { client } from '../client';
import { fetchStateDetails, fetchStateList } from '../queries/stateQueries';
import { State } from '../types/state';

class StateService {
  async getStateDetails(slug: string) {
    return await client.fetch<State[]>(fetchStateDetails, { slug });
  }

  async getStateList() {
    return await client.fetch(fetchStateList);
  }
}

export const stateService = new StateService();
