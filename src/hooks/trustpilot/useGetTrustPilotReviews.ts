import { APIKeysEnum } from '../../enums/APIKeysEnum';
import { trustPilotService } from '../../sanity';
import { useCustomQuery } from '../useCustomQuery';

export const getTrustPilotReviews = async () => {
  const data = await trustPilotService.getTrustPilotReviews();
  return data;
};

export const useGetTrustPilotReviews = () => {
  return useCustomQuery(
    [APIKeysEnum.TRUSTPILOT],
    () => getTrustPilotReviews(),
    {
      onErrorMessage: 'Error fetching Trust Pilot Reviews',
      onSuccessMessage: `Fetching Trust Pilot API Failed`,
    }
  );
};
