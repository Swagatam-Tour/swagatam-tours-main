import Bookmark from '../../assets/icons/Bookmark';
import Calendar from '../../assets/icons/Calendar';
import Container from '../shared/Container/Container';
import Flex from '../shared/Flex/Flex';
import Section from '../shared/Section/Section';
import { H1, Text } from '../shared/Text/Text';
import styles from './BlogPage.module.scss';
import Image from './Image/Image';
import TextBlock from './TextBlock/TextBlock';
import { getImageUrl } from '../../sanity/helper';
import { Blog, BlogDetails } from '../../sanity/types/blog';
import RevealContainerAnimation from '../shared/common/AnimationConatiners/RevealContainerAnimation';
import { pagefadeIn } from '../../constants/animations';
import { motion } from 'framer-motion';

interface Props {
  selectedBlog?: Blog;
}
const BlogPage: React.FC<Props> = ({ selectedBlog }) => {
  return (
    <motion.div
      initial={'hidden'}
      animate={'visible'}
      variants={pagefadeIn}
      className={styles.blogPage}
    >
      <Section>
        <H1 className={styles.pageHeading} fontWeight="semibold">
          {selectedBlog?.mainDescription}
        </H1>
        <Flex
          className={styles.content}
          justifyContent="center"
          gap="24px"
          alignItems="center"
        >
          <Flex
            justifyContent="center"
            alignItems="center"
            gap="8px"
            className={styles.block}
          >
            <Calendar />
            <Text fontSize={18} fontWeight="medium">
              {selectedBlog?.publicationDate}
            </Text>
          </Flex>
          <Flex
            justifyContent="center"
            alignItems="center"
            gap="8px"
            className={styles.block}
          >
            <Bookmark />
            <Text fontSize={18} fontWeight="medium">
              Written By: {selectedBlog?.author}
            </Text>
          </Flex>
        </Flex>
      </Section>
      <Container>
        <RevealContainerAnimation>
          <Section>
            <Image
              spacing={false}
              imageUrl={getImageUrl(selectedBlog?.bannerImage)}
            />
          </Section>
        </RevealContainerAnimation>

        <Section className={styles.smallWrapper}>
          {selectedBlog?.blogDetails?.map(
            (item: BlogDetails, index: number) => {
              return (
                <div key={index}>
                  <RevealContainerAnimation>
                    <TextBlock data={item} />
                  </RevealContainerAnimation>
                  <RevealContainerAnimation>
                    {index === 1 && selectedBlog.contentImage && (
                      <Image
                        imageUrl={getImageUrl(selectedBlog.contentImage)}
                      />
                    )}
                  </RevealContainerAnimation>
                </div>
              );
            }
          )}
        </Section>
      </Container>
    </motion.div>
  );
};

export default BlogPage;
