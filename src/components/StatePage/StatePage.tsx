import { useParams } from 'react-router-dom';
import DreamTour from '../shared/common/DreamTour/DreamTour';
import SmallBanner from '../shared/common/SmallBanner/SmallBanner';
import TravelChecklist from '../shared/common/TravelChecklist/TravelChecklist';
import Container from '../shared/Container/Container';
import Section from '../shared/Section/Section';
import Banner from './Banner/Banner';
import BestTours from './BestTours/BestTours';
import DidYouKnow from './DidYouKnow/DidYouKnow';
import FloatingImages from './FloatingImages/FloatingImages';
import SimilarTravel from './SimilarTravel/SimilarTravel';
import styles from './StatePage.module.scss';
import TopThings from './TopThings/TopThings';
import { useGetStateByName } from '../../hooks/useGetStateByName';
import { pagefadeIn } from '../../constants/animations';
import { motion } from 'framer-motion';
import Loader from '../shared/common/Loader/Loader';
import { useGetCountryStatesByName } from '../../hooks/countryAndState/useGetCountryStatesByName';

const StatePage = () => {
  const params = useParams();
  const { data, isLoading } = useGetStateByName(params.state || '');
  const { data: countryStates, isLoading: countryStatesLoading } =
    useGetCountryStatesByName(params.destination ?? '');

  const currentState = data?.length ? data?.[0] : null;
  const hasSecondBannerHeading = currentState?.secondaBannerHeading;
  const fourthBannerHeading = currentState?.fourthBannerHeading;
  const sixthBannerHeading = currentState?.sixthBannerHeading;
  const hasSimilarTravels = countryStates?.[0]?.states?.filter(
    (state: any) => state.slug !== params.state
  );

  if (!currentState || isLoading || countryStatesLoading) return <Loader />;

  return (
    <motion.div
      initial={'hidden'}
      animate={'visible'}
      variants={pagefadeIn}
      className={styles.statePage}
    >
      <Section>
        <Banner data={currentState} />
      </Section>
      {hasSecondBannerHeading && (
        <Container>
          <FloatingImages
            data={currentState.galleryImages}
            title={currentState.title}
            details={currentState}
          />
        </Container>
      )}
      <Container>
        <SmallBanner />
      </Container>
      {fourthBannerHeading && (
        <Container>
          <BestTours
            data={currentState.featuredTours}
            title={currentState.title}
            details={currentState}
          />
        </Container>
      )}
      <Container>
        <Section className={styles.travelChecklist}>
          <Container>
            <TravelChecklist pageName="state" data={currentState.pdfFile} />
          </Container>
        </Section>
      </Container>
      {sixthBannerHeading && (
        <Container>
          <TopThings
            data={currentState.topVisit}
            title={currentState.title}
            slug={currentState.slug}
            details={currentState}
          />
        </Container>
      )}
      <Container>
        <DidYouKnow />
      </Container>
      {hasSimilarTravels && (
        <Container>
          <SimilarTravel data={countryStates} />
        </Container>
      )}
      <Container className={styles.dreamTourContainer} spacing={false}>
        <Container>
          <DreamTour />
        </Container>
      </Container>
    </motion.div>
  );
};

export default StatePage;
