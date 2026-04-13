import clsx from 'clsx';
import styles from './Card.module.scss';
import ChevronDown from '../../../../../../assets/icons/ChevronDown';
import { Text } from '../../../../../shared/Text/Text';
import Content from './Content/Content';

interface Props {
  toggleItem: () => void;
  title: string;
  isOpen: boolean;
  hotel: string[];
  activities: string[];
}
const FaqCard: React.FC<Props> = ({
  toggleItem,
  title,
  isOpen,
  hotel,
  activities,
}) => {
  return (
    <div className={styles.accordionItem} onClick={toggleItem}>
      <div className={styles.accordionHeader}>
        <Text fontSize={18} fontWeight="semibold">
          {title}
        </Text>
        <div className={clsx(isOpen && styles.icon)}>
          <ChevronDown />
        </div>
      </div>

      <div className={clsx(styles.accordionContent, isOpen && styles.open)}>
        {hotel && <Content title="Plan for the day" list={hotel} />}
        {activities && <Content title="Activities" list={activities} />}
      </div>
    </div>
  );
};

export default FaqCard;
