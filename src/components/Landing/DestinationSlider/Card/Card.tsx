import { H3, H6 } from '../../../shared/Text/Text';
import styles from './Card.module.scss';
import { Link } from 'react-router-dom';
import clsx from 'clsx';

interface Props {
  isActive?: boolean;
  image: string;
  title: string;
  description?: string;
  href?: string;
}
const Card: React.FC<Props> = ({
  isActive,
  image,
  title,
  description,
  href,
}) => {
  return (
    <Link
      to={href && isActive ? href : ''}
      className={clsx(isActive && styles.activeLink, styles.mainCard)}
    >
      <div className={clsx(styles.card, isActive && styles.active)}>
        <div className={styles.imageWrap}>
          <div className={styles.grad}></div>
          <img className={styles.image} alt="image" src={image} />
          <div className={styles.subText}>
            <H6>{description}</H6>
          </div>
        </div>
      </div>
      <div className={styles.bottomText}>
        <H3 fontWeight="semibold">{title}</H3>
      </div>
    </Link>
  );
};

export default Card;
