import { useParams } from 'react-router-dom';
import NotSureTour from '../shared/common/NotSureTour/NotSureTour';
import SmallBanner from '../shared/common/SmallBanner/SmallBanner';
import Container from '../shared/Container/Container';
import Section from '../shared/Section/Section';
import { H1 } from '../shared/Text/Text';
import BannerSlider from './BannerSlider/BannerSlider';
import styles from './HolidayType.module.scss';
import RealStories2 from './RealStories2/RealStories2';
import TripSelection from './TripSelection/TripSelection';
import { pagefadeIn } from '../../constants/animations';
import { motion } from 'framer-motion';
import { useGetTourByHolidayType } from '../../hooks/tours/useGetTourByHolidayType';
import Loader from '../shared/common/Loader/Loader';
import { useGetHolidayTypeByName } from '../../hooks/holidayTypes/useGetHolidayTypeByName';
import { useGetTrustPilotReviewsByHolidayType } from '../../hooks/trustpilot/useGetTrustPilotReviewsByHolidayType';

const HolidayType = () => {
  const params = useParams();
  const { data, isLoading: isTourLoading } = useGetTourByHolidayType(
    params.type ?? ''
  );

  const { data: holidayTypeData, isLoading: isHolidayTypesLoading } =
    useGetHolidayTypeByName(params.type ?? '');
  const { data: reviewsData, isLoading: isReviewsLoading } =
    useGetTrustPilotReviewsByHolidayType(params.type ?? '');

  const hasFirstBanner = holidayTypeData?.[0].firstBannerHeading;
  const hasFeaturedTours =
    holidayTypeData &&
    holidayTypeData.length &&
    holidayTypeData[0].featuredTours
      ? holidayTypeData[0].featuredTours?.length > 0
      : false;
  const hasTripSelection = holidayTypeData?.[0].secondBannerHeading;
  const hasReviews = reviewsData
    ? reviewsData[0].trustPilotReviews?.length > 0
    : false;

  if (isTourLoading || isHolidayTypesLoading || isReviewsLoading)
    return <Loader />;
  return (
    <motion.div
      initial={'hidden'}
      animate={'visible'}
      variants={pagefadeIn}
      className={styles.holidayType}
    >
      {hasFirstBanner && (
        <Section>
          <H1 className={styles.pageHeading} fontWeight="semibold">
            {holidayTypeData?.[0].firstBannerHeading}
          </H1>
        </Section>
      )}
      {hasFeaturedTours && (
        <Section>
          <BannerSlider tourData={holidayTypeData} />
        </Section>
      )}
      {hasTripSelection && (
        <Container>
          <TripSelection
            tourData={data}
            heading={holidayTypeData?.[0].secondBannerHeading}
          />
        </Container>
      )}
      <Container spacing={false}>
        <SmallBanner />
      </Container>
      {hasReviews && (
        <Container>
          <RealStories2 data={reviewsData} />
        </Container>
      )}
      <Container className={styles.notSureContainer} spacing={false}>
        <Container>
          <NotSureTour />
        </Container>
      </Container>
    </motion.div>
  );
};

export default HolidayType;
