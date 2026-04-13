import { APIKeysEnum } from '../../enums/APIKeysEnum';
import { holidayTypeService } from '../../sanity';
import { useCustomQuery } from '../useCustomQuery';

export const getHolidayTypes = async () => {
  const data = await holidayTypeService.getHolidayTypes();
  return data;
};

export const useGetHolidayTypes = () => {
  return useCustomQuery([APIKeysEnum.HOLIDAY_TYPES], () => getHolidayTypes(), {
    onErrorMessage: 'Error fetching Holiday types',
    onSuccessMessage: `Fetching Holiday Types API Failed`,
  });
};
