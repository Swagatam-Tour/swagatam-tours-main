import { APIKeysEnum } from '../enums/APIKeysEnum';
import { homeService } from '../sanity';
import { useCustomQuery } from './useCustomQuery';

export const getHomePageDetails = async () => {
  const data = await homeService.getHomeDetails();
  return data;
};

export const useGetHomeDetails = () => {
  return useCustomQuery([APIKeysEnum.HOME], () => getHomePageDetails(), {
    onErrorMessage: 'Error fetching Home Details',
    onSuccessMessage: `Fetching Home Details API Failed`,
  });
};
