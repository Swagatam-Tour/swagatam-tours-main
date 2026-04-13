import { Swiper } from 'swiper/react';
import styles from './CurveSlider.module.scss';
import 'swiper/css';
import { Navigation } from 'swiper/modules';
import 'swiper/css/navigation';
import SwiperNav from '../SwiperNav/SwiperNav';

interface Props {
  children?: React.ReactNode;
  setActiveIndex?: (index: number) => void;
  data: any;
  hasNav?: boolean;
  spacing?: string;
  slidesPerView?: number[] | 'auto'[];
}
const CurveSlider: React.FC<Props> = ({
  children,
  setActiveIndex,
  data,
  hasNav = true,
  spacing = '24px',
  slidesPerView,
}) => {
  return (
    <div className={styles.curveSliderContainer}>
      <Swiper
        className={styles.swiper}
        modules={[Navigation]}
        spaceBetween={spacing}
        breakpoints={{
          200: {
            slidesPerView: slidesPerView ? slidesPerView[0] : 2, // Mobile
            spaceBetween: 0,
          },
          768: {
            slidesPerView: slidesPerView ? slidesPerView[1] : 2,
            spaceBetween: 20,
          },
          1024: {
            slidesPerView: slidesPerView ? slidesPerView[2] : 3,
            spaceBetween: 24,
          },
        }}
        speed={700}
        wrapperClass={'curveWrapper'}
        loop
        centeredSlides
        pagination={{ clickable: true }}
        scrollbar={{ draggable: true }}
        onSlideChange={(swiper) => {
          setActiveIndex
            ? setActiveIndex(Math.floor(swiper.realIndex % data.length))
            : '';
        }}
      >
        {children}
        {hasNav && <SwiperNav />}
      </Swiper>
    </div>
  );
};

export default CurveSlider;
