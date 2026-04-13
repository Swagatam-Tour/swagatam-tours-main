import { APIKeysEnum } from '../../enums/APIKeysEnum';
import { trustPilotService } from '../../sanity';
import { useCustomQuery } from '../useCustomQuery';

export const getDestinationTrustPilotReviews = async (slug: string) => {
  const data = await trustPilotService.getReveiwByDestination(slug);
  return data;
};

export const useGetTrustPilotReviewsByDestination = (slug: string) => {
  return useCustomQuery(
    [APIKeysEnum.TRUSTPILOT_DESTINATION, slug],
    () => getDestinationTrustPilotReviews(slug),
    {
      onErrorMessage: 'Error fetching Trust Pilot Reviews',
      onSuccessMessage: `Fetching Trust Pilot Destination Type API Failed`,
    }
  );
};
