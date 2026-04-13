import { APIKeysEnum } from '../../enums/APIKeysEnum';
import { countryService } from '../../sanity';
import { useCustomQuery } from '../useCustomQuery';

export const getCountryStatesByName = async (countryName: string) => {
  const data = await countryService.getStateByCountry(countryName);
  return data;
};

export const useGetCountryStatesByName = (countryName: string) => {
  return useCustomQuery(
    [APIKeysEnum.COUNTRYSTATES, countryName],
    () => getCountryStatesByName(countryName),
    {
      onErrorMessage: 'Error fetching tour',
      onSuccessMessage: `Fetching Country State API for '${countryName}' Failed`,
    }
  );
};
