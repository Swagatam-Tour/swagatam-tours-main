import { Swiper } from 'swiper/react';
import styles from './SingleBlockSlider.module.scss';
import 'swiper/css';
import { Pagination, Autoplay, EffectFade, Navigation } from 'swiper/modules';
import 'swiper/css/navigation';
import 'swiper/css/pagination';
import 'swiper/css/effect-fade';
import SwiperNav from '../SwiperNav/SwiperNav';

interface Props {
  children?: React.ReactNode;
  hasNavigation?: boolean;
  navClassName?: string;
  sliderPerView?: number | 'auto';
  isFade?: boolean;
  spaceBetween?: number;
}

const SingleBlockSlider: React.FC<Props> = ({
  children,
  hasNavigation = false,
  navClassName,
  sliderPerView = 1,
  isFade = true,
  spaceBetween,
}) => {
  return (
    <div className={styles.singleBlockSwiperContainer}>
      <Swiper
        wrapperClass="singleWrapper"
        speed={500}
        className={styles.singleBlockSwiper}
        modules={
          hasNavigation
            ? [Pagination, EffectFade, Navigation]
            : [Pagination, Autoplay, EffectFade]
        }
        spaceBetween={spaceBetween ? spaceBetween : 0}
        effect={isFade ? 'fade' : undefined}
        fadeEffect={{ crossFade: true }}
        slidesPerView={sliderPerView}
        pagination={{ clickable: true }}
        scrollbar={{ draggable: true }}
        autoplay={{
          delay: 3000,
          disableOnInteraction: false,
        }}
        loop
      >
        {children}
        {hasNavigation && <SwiperNav navClassName={navClassName} />}
      </Swiper>
    </div>
  );
};

export default SingleBlockSlider;
