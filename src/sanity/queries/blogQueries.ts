const blogFields = `{
  title,
  "slug": slug.current,
  author,
  featured,
  publicationDate,
  mainDescription,
  bannerImage,
  contentImage,
  blogDetails[]{
    subHeading,
    description
  }
}`;
const featuredBlogFields = `{
  title,
  "slug": slug.current,
  featured,
  mainDescription,
  bannerImage,
}`;

export const fetchFeaturedBlogs = `*[_type == "blog" && featured == true] ${featuredBlogFields}`;

export const fetchSelectedBlog = `*[_type == "blog" && slug.current == $slug] ${blogFields}`;
