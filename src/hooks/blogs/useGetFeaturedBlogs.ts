import { blogService } from '../../sanity';
import { APIKeysEnum } from '../../enums/APIKeysEnum';
import { useCustomQuery } from '../useCustomQuery';

export const getFeaturedBlogDetails = async () => {
  const data = await blogService.getFeaturedBlogs();
  return data;
};

export const useGetFeaturedBlogs = () => {
  return useCustomQuery(
    [APIKeysEnum.FEATURED_BLOGS],
    () => getFeaturedBlogDetails(),
    {
      onErrorMessage: 'Error fetching Featured Blogs Details',
      onSuccessMessage: `Fetching Featured Blogs API Failed`,
    }
  );
};
