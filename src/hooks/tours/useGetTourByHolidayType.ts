import { APIKeysEnum } from '../../enums/APIKeysEnum';
import { tourService } from '../../sanity';
import { useCustomQuery } from '../useCustomQuery';

export const getTourByHoliday = async (holidayType: string) => {
  const data = await tourService.getTourByHolidayType(holidayType);
  return data;
};

export const useGetTourByHolidayType = (holidayType: string) => {
  return useCustomQuery(
    [APIKeysEnum.HOLIDAY_TYPE, holidayType],
    () => getTourByHoliday(holidayType),
    {
      onErrorMessage: 'Error fetching tour',
      // onSuccessMessage: `Fetching Tour API for '${holidayType}' Failed`,
    }
  );
};
