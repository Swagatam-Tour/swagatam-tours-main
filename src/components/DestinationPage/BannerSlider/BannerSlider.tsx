import styles from './BannerSlider.module.scss';
import SingleBlockSlider from '../../shared/common/SingleBlockSlider/SingleBlockSlider';
import { SwiperSlide } from 'swiper/react';
import Card from './Card/Card';
import disc from '../../../assets/images/disc.svg';
import { Tour } from '../../../sanity/types/tour';
import { getImageUrl } from '../../../sanity/helper';
import { motion, useScroll, useTransform } from 'framer-motion';

interface BannerSliderProps {
  data: Tour[];
  countrySlug: string;
}

const BannerSlider: React.FC<BannerSliderProps> = ({ data, countrySlug }) => {
  // Track scroll position
  const { scrollYProgress } = useScroll();

  // Map scroll progress to rotation angle
  const rotate = useTransform(scrollYProgress, [0, 0.1], [0, 360]);
  return (
    <div className={styles.bannerSlide}>
      <motion.img
        style={{ rotate }}
        src={disc}
        alt="image"
        className={styles.disc}
      />
      <SingleBlockSlider>
        {data?.map((item: Tour, index: number) => {
          return (
            <SwiperSlide key={index}>
              <Card
                image={getImageUrl(item.thumbnail)}
                title={item.title}
                subTitle={item.description}
                href={`/destination/${countrySlug}/tour/${item.slug}`}
              />
            </SwiperSlide>
          );
        })}
      </SingleBlockSlider>
    </div>
  );
};

export default BannerSlider;
