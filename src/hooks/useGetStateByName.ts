import { APIKeysEnum } from '../enums/APIKeysEnum';
import { stateService } from '../sanity';
import { useCustomQuery } from './useCustomQuery';

export const getStateDetails = async (stateName: string) => {
  const data = await stateService.getStateDetails(stateName);
  return data;
};

export const useGetStateByName = (stateName: string) => {
  return useCustomQuery(
    [APIKeysEnum.STATE, stateName],
    () => getStateDetails(stateName),
    {
      onErrorMessage: 'Error fetching state',
      onSuccessMessage: `Fetching State API for '${stateName}' Failed`,
    }
  );
};
