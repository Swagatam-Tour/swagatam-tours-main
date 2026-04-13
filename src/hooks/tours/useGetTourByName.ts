import { APIKeysEnum } from '../../enums/APIKeysEnum';
import { tourService } from '../../sanity';
import { useCustomQuery } from '../useCustomQuery';

export const getTourByName = async (tourName: string) => {
  const data = await tourService.getTourByName(tourName);
  return data[0];
};

export const useGetTourByName = (tourName: string) => {
  return useCustomQuery(
    [APIKeysEnum.TOUR, tourName],
    () => getTourByName(tourName),
    {
      onErrorMessage: 'Error fetching tour',
      onSuccessMessage: `Fetching Tour API for '${tourName}' Failed`,
    }
  );
};
