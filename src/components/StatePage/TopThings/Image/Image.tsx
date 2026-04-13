import styles from './Image.module.scss';
import { H4, H6 } from '../../../shared/Text/Text';
import clsx from 'clsx';

interface Props {
  image: string;
  className?: string;
  text?: string;
  description?: string;
}
const Image: React.FC<Props> = ({ image, className, text, description }) => {
  return (
    <div className={clsx(styles.imageWrap, className)}>
      <div className={styles.image}>
        <img src={image} alt="image" />
      </div>
      <H4>{text}</H4>
      <H6>{description}</H6>
    </div>
  );
};

export default Image;
