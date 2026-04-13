import { APIKeysEnum } from '../../enums/APIKeysEnum';
import { trustPilotService } from '../../sanity';
import { useCustomQuery } from '../useCustomQuery';

export const getTourTrustPilotReviews = async (slug: string) => {
  const data = await trustPilotService.getReveiwByTour(slug);
  return data;
};

export const useGetTrustPilotReviewsByTour = (slug: string) => {
  return useCustomQuery(
    [APIKeysEnum.TRUSTPILOT_TOUR, slug],
    () => getTourTrustPilotReviews(slug),
    {
      onErrorMessage: 'Error fetching Trust Pilot Reviews',
      onSuccessMessage: `Fetching Trust Pilot Tour Type API Failed`,
    }
  );
};
