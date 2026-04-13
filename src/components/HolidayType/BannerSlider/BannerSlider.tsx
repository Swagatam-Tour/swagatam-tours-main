import styles from './BannerSlider.module.scss';
import SingleBlockSlider from '../../shared/common/SingleBlockSlider/SingleBlockSlider';
import { SwiperSlide } from 'swiper/react';
import Card from './Card/Card';
import disc from '../../../assets/images/disc.svg';
import { getImageUrl } from '../../../sanity/helper';
import { HolidayType } from '../../../sanity/types/holidayType';
import RevealContainerAnimation from '../../shared/common/AnimationConatiners/RevealContainerAnimation';
import { useScroll, useTransform, motion } from 'framer-motion';
import { springPop } from '../../../constants/animations';

const BannerSlider = ({
  tourData,
}: {
  tourData: HolidayType[] | undefined;
}) => {
  // Monitor the scroll progress of the element
  const { scrollYProgress } = useScroll({});
  const rotate = useTransform(scrollYProgress, [0, 1], [0, 360]);

  const filteredData =
    tourData && tourData.length > 0 ? tourData[0].featuredTours : null;
  return (
    <RevealContainerAnimation>
      <div className={styles.bannerSlide}>
        <motion.img
          style={{ rotate }}
          initial="hidden"
          animate="visible"
          variants={springPop}
          src={disc}
          alt="disc"
          className={styles.disc}
        />
        <SingleBlockSlider>
          {filteredData?.map((tour, index) => {
            return (
              <SwiperSlide key={index}>
                <Card
                  image={getImageUrl(tour.thumbnail)}
                  title={tour.title}
                  subTitle={tour.description}
                  href={`/destination/${tour.countrySlug}/tour/${tour.slug}`}
                />
              </SwiperSlide>
            );
          })}
        </SingleBlockSlider>
      </div>
    </RevealContainerAnimation>
  );
};

export default BannerSlider;
