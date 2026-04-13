import { APIKeysEnum } from '../../enums/APIKeysEnum';
import { holidayTypeService } from '../../sanity';
import { useCustomQuery } from '../useCustomQuery';

export const getHolidayTypeByName = async (name: string) => {
  const data = await holidayTypeService.getHolidayTypeByName(name);
  return data;
};

export const useGetHolidayTypeByName = (name: string) => {
  return useCustomQuery(
    [APIKeysEnum.HOLIDAY_TYPE_MAIN, name],
    () => getHolidayTypeByName(name),
    {
      onErrorMessage: 'Error fetching Holiday types',
      onSuccessMessage: `Fetching Holiday Types API Failed`,
    }
  );
};
