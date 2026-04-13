import { Link } from 'react-router-dom';
import FamilyTour from '../../../../../assets/icons/FamilyTour';
import { ColorsEnum } from '../../../../../enums/ColorsEnum';
import Flex from '../../../Flex/Flex';
import { H6, P } from '../../../Text/Text';
import styles from './Item.module.scss';
import clsx from 'clsx';
import { HolidayTypeEnum } from '../../../../../enums/HolidayTypeEnum';
import CruiseTour from '../../../../../assets/icons/CruiseTour';
import Couple from '../../../../../assets/icons/Couple';
import MiceTour from '../../../../../assets/icons/MiceTour';
import Mountains from '../../../../../assets/icons/Mountains';
import SouthTour from '../../../../../assets/icons/SouthTour';
import WildlifeTour from '../../../../../assets/icons/WildlifeTour';
import TrainTour from '../../../../../assets/icons/TrainTour';
import AyurvedaTour from '../../../../../assets/icons/AyurvedaTour';

interface Props {
  type: string;
  title: string;
  description?: string;
  href?: string;
  isActive?: boolean;
}
const Item: React.FC<Props> = ({
  type,
  href,
  title,
  description,
  isActive,
}) => {
  const getIcon = (type: string) => {
    if (type === HolidayTypeEnum.AYURVEDA_WELNESS) {
      return <AyurvedaTour />;
    } else if (type === HolidayTypeEnum.CRUISE_TOUR) {
      return <CruiseTour />;
    } else if (type === HolidayTypeEnum.HONEYMOON_TOUR) {
      return <Couple />;
    } else if (type === HolidayTypeEnum.LUXURY_TRAIN_TOUR) {
      return <TrainTour />;
    } else if (type === HolidayTypeEnum.MICE_TOUR) {
      return <MiceTour />;
    } else if (type === HolidayTypeEnum.NORTH_INDIA_TOUR) {
      return <Mountains />;
    } else if (type === HolidayTypeEnum.SOUTH_INDIA_TOUR) {
      return <SouthTour />;
    } else if (type === HolidayTypeEnum.WILDLIFE_TOUR) {
      return <WildlifeTour />;
    } else {
      return <FamilyTour />;
    }
  };
  return (
    <Link to={href ? href : ''}>
      <Flex gap="12px" className={clsx(styles.item, isActive && styles.active)}>
        <div className={styles.icon}>{getIcon(type)}</div>
        <Flex direction="column">
          <H6 fontWeight="semibold">{title}</H6>
          <P fontWeight="regular" color={ColorsEnum.Neutral300}>
            {description}
          </P>
        </Flex>
      </Flex>
    </Link>
  );
};

export default Item;
