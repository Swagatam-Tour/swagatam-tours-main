import styles from './State.module.scss';
import { Text } from '../../../Text/Text';
import { ColorsEnum } from '../../../../../enums/ColorsEnum';
import { Link } from 'react-router-dom';
import clsx from 'clsx';

interface Props {
  href?: string;
  title: string;
  destinationSlug: string;
  isActive?: boolean;
  isState: boolean;
}
const State: React.FC<Props> = ({
  href = '',
  title,
  destinationSlug,
  isActive,
  isState,
}) => {
  return (
    <Link
      to={`/destination/${destinationSlug}${
        isState ? `/${href}` : `/tour/${href}`
      }`}
      className={clsx(isActive && styles.active)}
    >
      <Text
        className={styles.text}
        color={ColorsEnum.Neutral900}
        fontSize={18}
        fontWeight="semibold"
        variant="li"
      >
        {title}
      </Text>
    </Link>
  );
};

export default State;
