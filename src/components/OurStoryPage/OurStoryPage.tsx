import Metrics from '../shared/common/Metrics/Metrics';
import Container from '../shared/Container/Container';
import Section from '../shared/Section/Section';
import styles from './OurStoryPage.module.scss';
import Block1 from './Block/Block1';
import Block2 from './Block/Block2';
import Visionaries from './Visionaries/Visionaries';
import { pagefadeIn } from '../../constants/animations';
import { motion } from 'framer-motion';
import Loader from '../shared/common/Loader/Loader';
import { useGetHomeDetails } from '../../hooks/useGetHomeDetails';

const AboutUs = () => {
  const { data, isLoading } = useGetHomeDetails();
  const homeDetails = data?.[0] || null;

  if (isLoading) return <Loader />;

  return (
    <motion.div
      key={'ourStory'}
      initial={'hidden'}
      animate={'visible'}
      variants={pagefadeIn}
      className={styles.about}
    >
      <Section>
        <Block1 />
      </Section>
      <hr />
      <Section>
        <Block2 />
      </Section>
      <Section>
        <Metrics metrics={homeDetails?.statistics?.[0]} />
      </Section>
      <Container className={styles.visionariesContainer}>
        <Visionaries />
      </Container>
    </motion.div>
  );
};

export default AboutUs;
