import { Swiper, SwiperSlide } from 'swiper/react';
import styles from './StoriesSlider.module.scss';
import 'swiper/css';
import { Pagination, Autoplay, EffectFade } from 'swiper/modules';
import 'swiper/css/navigation';
import 'swiper/css/pagination';
import 'swiper/css/effect-fade';
import Card from './Card/Card';
import { Review } from '../../../../sanity/types/trustPilot';

const StoriesSlider = ({
  trustPilotReviews,
}: {
  trustPilotReviews: Review[];
}) => {
  return (
    <div className={styles.blockSwiperContainer}>
      <Swiper
        wrapperClass="singleWrapper"
        speed={500}
        loop
        className={styles.singleBlockSwiper}
        modules={[Pagination, Autoplay, EffectFade]}
        spaceBetween={0}
        effect="fade"
        fadeEffect={{ crossFade: true }}
        slidesPerView={1}
        pagination={{ clickable: true }}
        scrollbar={{ draggable: true }}
        autoplay={{
          delay: 3000,
          disableOnInteraction: false,
        }}
      >
        {trustPilotReviews?.map((item: Review, index: number) => (
          <SwiperSlide key={index}>
            <Card item={item} />
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
};

export default StoriesSlider;
