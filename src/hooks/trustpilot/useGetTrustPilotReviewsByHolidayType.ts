import { APIKeysEnum } from '../../enums/APIKeysEnum';
import { trustPilotService } from '../../sanity';
import { useCustomQuery } from '../useCustomQuery';

export const getHolidayTypeTrustPilotReviews = async (slug: string) => {
  const data = await trustPilotService.getReveiwByHolidayType(slug);
  return data;
};

export const useGetTrustPilotReviewsByHolidayType = (slug: string) => {
  return useCustomQuery(
    [APIKeysEnum.TRUSTPILOT_HOLIDAY_TYPE, slug],
    () => getHolidayTypeTrustPilotReviews(slug),
    {
      onErrorMessage: 'Error fetching Trust Pilot Reviews',
      onSuccessMessage: `Fetching Trust Pilot Holiday Type API Failed`,
    }
  );
};
