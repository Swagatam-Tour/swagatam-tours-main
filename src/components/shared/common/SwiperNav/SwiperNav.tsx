import styles from './SwiperNav.module.scss';
import { useSwiper } from 'swiper/react';
import clsx from 'clsx';
import Arrow from '../../../../assets/icons/OrangeArrow';

interface Props {
  navClassName?: string;
}
const SwiperNav: React.FC<Props> = ({ navClassName }) => {
  const swiper = useSwiper();

  return (
    <>
      <button
        className={clsx(styles.arrow, styles.prev, navClassName)}
        onClick={() => swiper.slidePrev()}
      >
        <Arrow />
      </button>
      <button
        className={clsx(styles.arrow, styles.next, navClassName)}
        onClick={() => swiper.slideNext()}
      >
        <Arrow />
      </button>
    </>
  );
};

export default SwiperNav;
