import clsx from 'clsx';
import styles from './Image.module.scss';

interface Props {
  image: string;
  className?: string;
  isActive?: boolean;
}
const Image: React.FC<Props> = ({ image, className }) => {
  return (
    <div className={clsx(styles.image, className)}>
      <img src={image} alt="image" />
    </div>
  );
};

export default Image;
