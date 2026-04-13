import clsx from 'clsx';
import styles from './Image.module.scss';

interface Props {
  imageUrl: string;
  spacing?: boolean;
}
const Image: React.FC<Props> = ({ imageUrl, spacing = true }) => {
  return (
    <div className={clsx(styles.image, spacing && styles.spacing)}>
      <img src={imageUrl} alt="image" />
    </div>
  );
};

export default Image;
