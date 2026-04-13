import { APIKeysEnum } from '../../enums/APIKeysEnum';
import { countryService } from '../../sanity';
import { useCustomQuery } from '../useCustomQuery';

export const getCountryByName = async (countryName: string) => {
  const data = await countryService.getCountryByName(countryName);
  return data;
};

export const useGetCountryByName = (countryName: string) => {
  return useCustomQuery(
    [APIKeysEnum.COUNTRY, countryName],
    () => getCountryByName(countryName),
    {
      onErrorMessage: 'Error fetching tour',
      onSuccessMessage: `Fetching Tour API for '${countryName}' Failed`,
    }
  );
};
