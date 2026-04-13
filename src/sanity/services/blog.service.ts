import { client } from '../client';
import { fetchSelectedBlog, fetchFeaturedBlogs } from '../queries/blogQueries';
import { Blog } from '../types/blog';

class BlogService {
  async getFeaturedBlogs() {
    return await client.fetch<Blog[]>(fetchFeaturedBlogs);
  }
  async getSelectedBlog(slug: string) {
    try {
      return await client.fetch<Blog[]>(fetchSelectedBlog, { slug });
    } catch (error) {
      console.error('Error fetching tours:', error);
      return [];
    }
  }
}

export const blogService = new BlogService();
