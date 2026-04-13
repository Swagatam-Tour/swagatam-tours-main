import Aircraft from '../../../../assets/icons/Aircraft';
import Car from '../../../../assets/icons/Car';
import Hotel from '../../../../assets/icons/Hotel';
import { TripDetail } from '../../../../sanity/types/tour';
import Flex from '../../../shared/Flex/Flex';
import { H6 } from '../../../shared/Text/Text';
import Plan from './Plan/Plan';
import styles from './TripDetails.module.scss';

interface Props {
  tripDetails: TripDetail | null;
  isTemplate?: boolean;
}
const TripDetails: React.FC<Props> = ({ tripDetails, isTemplate }) => {
  return (
    <div className={styles.tripDetails}>
      <Flex className={styles.counts} alignItems="center" gap="42px">
        {tripDetails?.activities && (
          <Flex alignItems="center" gap="8px" className={styles.item}>
            <Aircraft />
            <H6 fontWeight="semibold">{tripDetails.activities} Activities</H6>
          </Flex>
        )}
        {tripDetails?.transfers && (
          <Flex alignItems="center" gap="8px" className={styles.item}>
            <Car />
            <H6 fontWeight="semibold">{tripDetails.transfers} Transfers</H6>
          </Flex>
        )}
        {tripDetails?.hotels && (
          <Flex alignItems="center" gap="8px" className={styles.item}>
            <Hotel />
            <H6 fontWeight="semibold">{tripDetails.hotels} Hotels</H6>
          </Flex>
        )}
      </Flex>
      <div className={styles.content}>
        <Plan isTemplate={isTemplate} itineary={tripDetails?.itineary} />
      </div>
    </div>
  );
};

export default TripDetails;
