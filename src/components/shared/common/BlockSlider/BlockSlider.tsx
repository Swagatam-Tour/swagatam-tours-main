import { Swiper } from 'swiper/react';
import SwiperCore from 'swiper';
import styles from './BlockSlider.module.scss';
import 'swiper/css';
import { Navigation, Pagination } from 'swiper/modules';
import 'swiper/css/navigation';
import SwiperNav from '../SwiperNav/SwiperNav';
import { useEffect, useRef } from 'react';

interface Props {
  children?: React.ReactNode;
  hasPagination?: boolean;
}

const BlockSlider: React.FC<Props> = ({ children, hasPagination = false }) => {
  const swiperRef = useRef<SwiperCore | null>(null);

  useEffect(() => {
    if (swiperRef.current) {
      swiperRef.current.update(); // ✅ Update Swiper instead of destroying/reinitializing
    }
  }, [children]); // Re-run when children change

  const childrenArray = Array.isArray(children) ? children : [children];

  return (
    <div className={styles.blockSwiperContainer}>
      <Swiper
        speed={700}
        className={styles.swiper}
        modules={hasPagination ? [Navigation, Pagination] : [Navigation]}
        spaceBetween={24} // ✅ Use number instead of string
        slidesPerView="auto"
        pagination={{ clickable: true }}
        scrollbar={{ draggable: true }}
        loop
        centeredSlides={childrenArray?.length > 3 ? true : false}
        onSwiper={(swiper) => (swiperRef.current = swiper)} // ✅ Store Swiper instance
        centerInsufficientSlides={childrenArray?.length > 3 ? false : true}
      >
        {children}
        {childrenArray?.length > 3 && <SwiperNav />}
      </Swiper>
    </div>
  );
};

export default BlockSlider;
