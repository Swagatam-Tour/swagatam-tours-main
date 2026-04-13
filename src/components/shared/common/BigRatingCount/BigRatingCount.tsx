import styles from './BigRatingCount.module.scss';
import reviewStars from '../../../../assets/images/reviewStars.svg';
import { H6 } from '../../Text/Text';

interface Props {
  rating: number | string;
  totalReviews: number | string;
}
const BigRatingCount: React.FC<Props> = ({ rating, totalReviews }) => {
  return (
    <div className={styles.review}>
      <img src={reviewStars} alt="stars" />
      <p>{rating}</p>
      <H6>{totalReviews} Reviews</H6>
    </div>
  );
};

export default BigRatingCount;
