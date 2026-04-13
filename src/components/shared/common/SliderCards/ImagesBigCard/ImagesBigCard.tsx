import styles from './ImagesBigCard.module.scss';
import { Link } from 'react-router-dom';
import { H4 } from '../../../Text/Text';
import { Image } from '../../../../../sanity/types/common';
import { getImageUrl } from '../../../../../sanity/helper';

interface Props {
  images: Image[];
  title?: string;
  href?: string;
}
const ImagesBigCard: React.FC<Props> = ({
  images,
  title = 'Stays that shine brighter than stars',
  href,
}) => {
  return (
    <Link to={href ? href : ''}>
      <div className={styles.card}>
        <div className={styles.imageWrap}>
          {images?.map((image: Image, index: number) => {
            return (
              <img
                key={index}
                className={styles.image}
                alt="image"
                src={getImageUrl(image)}
              />
            );
          })}
        </div>
        <H4 fontWeight="semibold">{title}</H4>
      </div>
    </Link>
  );
};

export default ImagesBigCard;
