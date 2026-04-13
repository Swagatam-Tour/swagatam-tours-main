import styles from './Card.module.scss';
import dummyImage from '../../../../assets/images/banner.png';
import { Link } from 'react-router-dom';
import { H6, P } from '../../../shared/Text/Text';

const Card = () => {
  return (
    <Link to={''}>
      <div className={styles.card}>
        <div className={styles.imageWrap}>
          <img className={styles.image} alt="image" src={dummyImage} />
          <div className={styles.tag}>
            <P>50+ tours in past 3 months</P>
          </div>
        </div>
        <H6 fontWeight="semibold">Rajasthan</H6>
      </div>
    </Link>
  );
};

export default Card;
