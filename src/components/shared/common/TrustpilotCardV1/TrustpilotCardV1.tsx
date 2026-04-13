import Flex from '../../Flex/Flex';
import { H3, H5, P } from '../../Text/Text';
import styles from './TrustpilotCardV1.module.scss';
import { Link } from 'react-router-dom';
import TrendDown from '../../../../assets/icons/TrendDown';
import { Image } from '../../../../sanity/types/common';
import clsx from 'clsx';

interface Props {
  image: Image | string;
  title: string;
  name: string;
  date: string;
  openPictures?: () => void;
  className?: string;
}
const TrustpilotCardV1: React.FC<Props> = ({
  image,
  openPictures,
  title,
  name,
  date,
  className,
}) => {
  return (
    <div
      className={clsx(styles.truspilotCardV1, className)}
      style={{
        backgroundImage: `url(${image})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundRepeat: 'no-repeat',
      }}
    >
      <div className={styles.bg}></div>
      <Flex
        direction="column"
        justifyContent="space-between"
        className={styles.content}
      >
        <H3>{title}</H3>
        <Flex
          justifyContent="space-between"
          alignItems="center"
          className={styles.nameDate}
        >
          <div>
            <H5>{name}</H5>
            <P fontWeight="regular">{date}</P>
          </div>
          <Flex gap="4px" alignItems="center" className={styles.know}>
            <Link onClick={openPictures} to={''}>
              View 23+ Photos
            </Link>
            <TrendDown />
          </Flex>
        </Flex>
      </Flex>
    </div>
  );
};

export default TrustpilotCardV1;
