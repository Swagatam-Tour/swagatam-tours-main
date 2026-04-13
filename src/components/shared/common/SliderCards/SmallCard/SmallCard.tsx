import styles from './SmallCard.module.scss';
import { Link } from 'react-router-dom';
import { H6, P } from '../../../Text/Text';

interface Props {
  href?: string;
  image: string;
  description?: string;
  title: string;
  tag?: string;
}
const SmallCard: React.FC<Props> = ({
  href,
  image,
  description,
  title,
  tag,
}) => {
  return (
    <Link to={href ? href : ''}>
      <div className={styles.smallCard}>
        <div className={styles.imageWrap}>
          <img className={styles.image} alt="image" src={image} />
          {description && (
            <div className={styles.subText}>
              <H6>{description}</H6>
            </div>
          )}
          {tag && (
            <div className={styles.tag}>
              <P>{tag}</P>
            </div>
          )}
        </div>
        <H6 fontWeight="semibold">{title}</H6>
      </div>
    </Link>
  );
};

export default SmallCard;
