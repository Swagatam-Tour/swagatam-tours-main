import { APIKeysEnum } from '../../enums/APIKeysEnum';
import { blogService } from '../../sanity';
import { useCustomQuery } from '../useCustomQuery';

export const getSelectedBlogDetails = async (slug: string) => {
  const data = await blogService.getSelectedBlog(slug);
  return data;
};

export const useGetSelectedBlog = (slug: string) => {
  return useCustomQuery(
    [APIKeysEnum.SELECTED_BLOG, slug],
    () => getSelectedBlogDetails(slug),
    {
      onErrorMessage: 'Error fetching Selected Blogs Details',
      onSuccessMessage: `Fetching Selected Blog API Failed`,
    }
  );
};
