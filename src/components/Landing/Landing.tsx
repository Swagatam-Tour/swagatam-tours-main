import styles from './Landing.module.scss';
import Section from '../shared/Section/Section';
import Banner from './Banner/Banner';
import Metrics from '../shared/common/Metrics/Metrics';
import SmallBanner from '../shared/common/SmallBanner/SmallBanner';
import Container from '../shared/Container/Container';
import DreamTour from '../shared/common/DreamTour/DreamTour';
import Partners from './Partners/Partners';
import Awards from './Awards/Awards';
import Blogs from './Blogs/Blogs';
import HolidayTypes from './HolidayTypes/HolidayTypes';
import DestinationSlider from './DestinationSlider/DestinationSlider';
import Luxury from './Luxury/Luxury';
import NotSureTour from '../shared/common/NotSureTour/NotSureTour';
import TripStories from './TripStories/TripStories';
import Loader from '../shared/common/Loader/Loader';
import HeroHeading from './HeroHeading/HeroHeading';
import { motion } from 'framer-motion';
import { pagefadeIn } from '../../constants/animations';
import { useGetHomeDetails } from '../../hooks/useGetHomeDetails';

const Landing = () => {
  const { data, isLoading } = useGetHomeDetails();
  const homeDetails = data?.[0] || null;
  const bannerUrl = homeDetails?.bannerImage || '';

  if (isLoading) return <Loader />;

  return (
    <motion.div
      className={styles.home}
      initial={'hidden'}
      animate={'visible'}
      variants={pagefadeIn}
    >
      <Section>
        
        <HeroHeading heading={homeDetails?.description} />
      </Section>

   <Section>
     <p className={styles.desctext} >{homeDetails?.descriptiond} </p>
     
      </Section>

      
      <Section>
        <Banner bannerUrl={bannerUrl} />
      </Section>
      <Section>
        <Metrics metrics={homeDetails?.statistics?.[0]} />
      </Section>

      <Container className={styles.statesSlider}>
        <DestinationSlider />
      </Container>
      <Container spacing={false}>
        <SmallBanner />
      </Container>
      <Container>
        <HolidayTypes />
      </Container>

      <Container className={styles.luxurySlider}>
        <Luxury />
      </Container>
      <Container>
        <Partners clients={homeDetails?.clients} />
      </Container>
      <Section className={styles.notSureContainer}>
        <Container>
          <NotSureTour />
        </Container>
      </Section>
      <Container>
        <TripStories />
      </Container>
      <Container>
        <Awards awards={homeDetails?.awards} />
      </Container>
      <Container>
        <Blogs />
      </Container>

      <Container className={styles.dreamTourContainer} spacing={false}>
        <Container>
          <DreamTour />
        </Container>
      </Container>
    </motion.div>
  );
};

export default Landing;
