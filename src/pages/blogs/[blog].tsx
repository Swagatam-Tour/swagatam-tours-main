import BlogPage from '../../components/BlogPage/BlogPage';
import Breadcrumbs from '../../components/shared/common/Breadcrumbs/Breadcrumbs';
import useQueryParams from '../../hooks/useQueryParams';
import { AnimatePresence } from 'framer-motion';
import Loader from '../../components/shared/common/Loader/Loader';
import { useGetSelectedBlog } from '../../hooks/blogs/useGetSelectedBlog';
import CustomHead from '../../components/shared/CustomHead/CustomHead';

const Blog = () => {
  const params = useQueryParams();
  const { data: blogData, isLoading } = useGetSelectedBlog(params.blog ?? '');

  if (isLoading) return <Loader />;

  const breadCrumbPaths = [
    {
      label: 'Blog',
      href: '',
    },
    {
      label: (blogData && blogData[0]?.title) || 'Loading...',
      href: '',
    },
  ];

  return (
    <>
      <CustomHead title="Blog" description={blogData?.[0].title} />
      <AnimatePresence mode="wait">
        <Breadcrumbs paths={breadCrumbPaths} />
        <BlogPage selectedBlog={blogData?.[0]} />
      </AnimatePresence>
    </>
  );
};
export default Blog;
