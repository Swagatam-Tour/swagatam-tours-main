import styles from './Blogs.module.scss';
import BlogCard from '../../shared/common/BlogCard/BlogCard';
import SectionHeading from '../../shared/common/SectionHeading/SectionHeading';
import Section from '../../shared/Section/Section';
import { getImageUrl } from '../../../sanity/helper';
import RevealContainerAnimation from '../../shared/common/AnimationConatiners/RevealContainerAnimation';
import { useGetFeaturedBlogs } from '../../../hooks/blogs/useGetFeaturedBlogs';

const Blogs = () => {
  const { data: blogs, isLoading } = useGetFeaturedBlogs();

  if (isLoading) return;
  return (
    <div>
      <SectionHeading>A to Z of travel</SectionHeading>
      <RevealContainerAnimation>
        <Section className={styles.grid}>
          <BlogCard
            imageUrl={getImageUrl(blogs?.[0].bannerImage)}
            heading={blogs?.[0].title}
            subHeading={blogs?.[0].mainDescription}
            linkUrl={`/blogs/${blogs?.[0].slug}`}
          />
          <BlogCard
            isRow
            imageUrl={getImageUrl(blogs?.[1].bannerImage)}
            heading={blogs?.[1].title}
            subHeading={blogs?.[1].mainDescription}
            linkUrl={`/blogs/${blogs?.[1].slug}`}
          />
          <BlogCard
            isRow
            imageUrl={getImageUrl(blogs?.[2].bannerImage)}
            heading={blogs?.[2].title}
            subHeading={blogs?.[2].mainDescription}
            linkUrl={`/blogs/${blogs?.[2].slug}`}
          />
        </Section>
      </RevealContainerAnimation>
    </div>
  );
};

export default Blogs;
