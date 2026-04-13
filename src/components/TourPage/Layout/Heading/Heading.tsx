import Flex from '../../../shared/Flex/Flex';
import styles from './Heading.module.scss';
import { H6, Text } from '../../../shared/Text/Text';
import RatingStar from '../../../../assets/icons/RatingStar';
import TrendDown from '../../../../assets/icons/TrendDown';
import { Link } from 'react-router-dom';
import TourTag from './TourTag/TourTag';
import { Tour } from '../../../../sanity/types/tour';

const Heading = ({ tour }: { tour: Tour }) => {
  return (
    <Flex className={styles.headingWrap} justifyContent="space-between">
      <div className={styles.ratingWrap}>
        <Text fontSize={36} fontWeight="semibold" variant="h2">
          {tour?.title}
        </Text>
        <div className={styles.rating}>
          {tour?.tourRating && (
            <Flex alignItems="center" gap="6px">
              <RatingStar />
              <H6 fontWeight="medium">{tour.tourRating}/5</H6>
            </Flex>
          )}
          {tour.reviewsCount && (
            <>
              <div className={styles.dot}></div>
              <Link to="" className={styles.reviewLink}>
                <Flex alignItems="center" gap="6px">
                  <H6 fontWeight="medium">{tour.reviewsCount} reviews</H6>
                  <TrendDown />
                </Flex>
              </Link>
            </>
          )}
        </div>
      </div>
      {tour?.tourTag && <TourTag title={tour.tourTag} />}
    </Flex>
  );
};

export default Heading;
