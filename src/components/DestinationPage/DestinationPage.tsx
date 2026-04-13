import Section from '../shared/Section/Section';
import styles from './DestinationPage.module.scss';
import BannerSlider from './BannerSlider/BannerSlider';
import Container from '../shared/Container/Container';
import DiscountsSlider from './DiscountsSlider/DiscountsSlider';
import UnforgettableToursSlider from './UnforgettableToursSlider/UnforgettableToursSlider';
import DiscoverMagic from './DiscoverMagic/DiscoverMagic';
import DreamTour from '../shared/common/DreamTour/DreamTour';
import NotSureTour from '../shared/common/NotSureTour/NotSureTour';
import TravelChecklist from '../shared/common/TravelChecklist/TravelChecklist';
import RegionsSlider from './RegionsSlider/RegionsSlider';
import ExclusiveTravel from './ExclusiveTravel/ExclusiveTravel';
import RealStories from './RealStories/RealStories';
import useQueryParams from '../../hooks/useQueryParams';
import { useMemo } from 'react';
import { pagefadeIn } from '../../constants/animations';
import { motion } from 'framer-motion';
import { useGetCountryByName } from '../../hooks/countryAndState/useGetCountryByName';
import Loader from '../shared/common/Loader/Loader';
import { useGetTrustPilotReviewsByDestination } from '../../hooks/trustpilot/useGetTrustPilotReviewsByDestination';

const DestinationPage = () => {
  const params = useQueryParams();
  const destination = useMemo(
    () => params.destination || '',
    [params.destination]
  );
  const { data: realStories, isLoading } = useGetTrustPilotReviewsByDestination(
    params.destination ?? ''
  );

  const { data: countryData } = useGetCountryByName(destination);
  const requiredData = countryData ? countryData[0] : null;
  const tourData = requiredData?.states
    ?.flatMap((state) => state.tours)
    .filter((tour) => tour !== null);
  const hasbanner = requiredData
    ? requiredData?.featuredTours?.length > 0
    : false;
  const hasTourData = tourData ? tourData?.length > 0 : false;
  const hasDiscountsHeading = requiredData?.thirdBannerHeading;
  const hasDiscoverHeading = requiredData?.swagatamSection?.mainHeading;
  const hasExclusiveTours = requiredData?.governmentTourPackages;
  const hasRealStories = realStories
    ? realStories[0]?.trustPilotReviews?.length > 0
    : false;

  const countryName = requiredData?.title || '';

  if (!requiredData || isLoading) return <Loader />;
  return (
    <motion.div
      initial={'hidden'}
      animate={'visible'}
      variants={pagefadeIn}
      className={styles.destination}
    >
      {hasbanner && (
        <Section className={styles.bannerSlide}>
          <BannerSlider data={requiredData?.featuredTours} countrySlug={requiredData?.slug} />
        </Section>
      )}
      {hasTourData && (
        <Container>
          <UnforgettableToursSlider
            countryName={countryName}
            data={requiredData?.states}
            detail={requiredData}
          />
        </Container>
      )}
      {hasDiscountsHeading && (
        <Container>
          <DiscountsSlider
            data={requiredData?.exclusivePackages}
            detail={requiredData}
          />
        </Container>
      )}
      {hasDiscoverHeading && (
        <Container className={styles.discoverMagicSection}>
          <DiscoverMagic
            mainImage={requiredData?.magicImage}
            galleryImages={requiredData?.magicImageGallery}
            swagatamSection={requiredData?.swagatamSection}
          />
        </Container>
      )}
      <Container>
        <Section className={styles.travelChecklist}>
          <Container>
            <TravelChecklist
              pageName="destination"
              data={requiredData?.pdfFile}
            />
          </Container>
        </Section>
      </Container>
      {requiredData?.title == 'India' && (
        <Container>
          <RegionsSlider
            countryName={countryName}
            data={requiredData?.states}
          />
        </Container>
      )}
      {hasExclusiveTours && (
        <Container>
          <ExclusiveTravel
            countryName={countryName}
            data={requiredData?.governmentTourPackages}
            detail={requiredData}
          />
        </Container>
      )}

      <Container className={styles.dreamTourContainer} spacing={false}>
        <Container>
          <DreamTour />
        </Container>
      </Container>
      {hasRealStories && (
        <Container className={styles.realContainer}>
          <RealStories data={realStories} />
        </Container>
      )}
      <Container className={styles.notSureContainer}>
        <Container>
          <NotSureTour
            heading={
              <>
                Not sure about your plans?<br></br> Let us help you
              </>
            }
            body="Simply answer a few questions, and we’ll plan your perfect getaway. Get the itinerary of your dream vacation in no time."
            ctaText="Craft a Trip!"
          />
        </Container>
      </Container>
    </motion.div>
  );
};

export default DestinationPage;
