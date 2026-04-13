import useQueryParams from '../../hooks/useQueryParams';
import RealStories from '../TourPage/RealStories/RealStories';
import DreamTour from '../shared/common/DreamTour/DreamTour';
import Container from '../shared/Container/Container';
import Section from '../shared/Section/Section';
import ImageGallery from './ImageGallery/ImageGallery';
import Inclusions from './Inclusions/Inclusions';
import Layout from './Layout/Layout';
import Policies from './Policies/Policies';
import ThingsToKnow from './ThingsToKnow/ThingsToKnow';
import styles from './TourPage.module.scss';
import { Tour } from '../../sanity/types/tour';
import { pagefadeIn } from '../../constants/animations';
import { motion } from 'framer-motion';
import { useGetTourByName } from '../../hooks/tours/useGetTourByName';
import ItineraryTemplate from './Layout/ItineraryTemplate/ItineraryTemplate';
import { usePDF } from 'react-to-pdf';
import { useState } from 'react';
import { useGetTrustPilotReviewsByTour } from '../../hooks/trustpilot/useGetTrustPilotReviewsByTour';
import Loader from '../shared/common/Loader/Loader';

const TourPage = () => {
  const params = useQueryParams();
  const { data } = useGetTourByName(params.tour);
  const { data: reviewsdata, isLoading } = useGetTrustPilotReviewsByTour(
    params.tour ?? ''
  );

  const [templateData, setTemplateData] = useState<any>();
  const selectedTour = data as Tour;
  const { toPDF, targetRef } = usePDF({
    filename: 'Itineary.pdf',
  });
  const tourName = selectedTour ? selectedTour.title : '';
  const hasReviews = reviewsdata
    ? reviewsdata[0].trustPilotReviews?.length > 0
    : false;

  if (!selectedTour || isLoading) return <Loader />;

  return (
    <div style={{ overflow: 'hidden', position: 'relative' }}>
      <motion.div
        initial={'hidden'}
        animate={'visible'}
        variants={pagefadeIn}
        className={styles.tourPage}
      >
        <Section>
          <ImageGallery tour={selectedTour} />
        </Section>
        <Container>
          <Section>
            <Layout
              toPdf={toPDF}
              setTemplateData={setTemplateData}
              tour={selectedTour}
            />
          </Section>
        </Container>
        {hasReviews && (
          <Container className={styles.realStoriesContainer}>
            <RealStories
              data={reviewsdata}
              isBrownBg
              className={styles.realStories}
            />
          </Container>
        )}
        {selectedTour.exclusions?.length > 0 ||
          (selectedTour.inclusions?.length > 0 && (
            <Container>
              <Section>
                <Inclusions tour={selectedTour} />
              </Section>
            </Container>
          ))}
        {selectedTour.thingsToKnow && selectedTour.thingsToKnow.length > 0 && (
          <Container className={styles.thingsContainer}>
            <Section>
              <ThingsToKnow tour={selectedTour} />
            </Section>
          </Container>
        )}
        <Container>
          <Policies />
        </Container>
        <Container className={styles.dreamTourContainer} spacing={false}>
          <Container>
            <DreamTour />
          </Container>
        </Container>
      </motion.div>
      <ItineraryTemplate
        tourName={tourName}
        data={templateData}
        templateRef={targetRef}
      />
    </div>
  );
};

export default TourPage;
