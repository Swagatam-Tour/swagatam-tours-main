import { SwiperSlide } from 'swiper/react';
import BlockSlider from '../../shared/common/BlockSlider/BlockSlider';
import styles from './TripSelection.module.scss';
import SectionHeading from '../../shared/common/SectionHeading/SectionHeading';
import SmallCard from '../../shared/common/SliderCards/SmallCard/SmallCard';
import { Tour } from '../../../sanity/types/tour';
import { getImageUrl } from '../../../sanity/helper';
import RevealContainerAnimation from '../../shared/common/AnimationConatiners/RevealContainerAnimation';
interface Props {
  tourData?: Tour[];
  heading?: string;
}
const TripSelection: React.FC<Props> = ({ tourData, heading }) => {
  return (
    <div className={styles.tripSelection}>
      <SectionHeading>{heading}</SectionHeading>
      <RevealContainerAnimation>
        <BlockSlider>
          {tourData?.map((tour, index) => {
            return (
              <SwiperSlide className={styles.slider} key={index}>
                <SmallCard
                  image={getImageUrl(tour.thumbnail)}
                  title={tour.title}
                  tag={tour.tourTag}
                  href={`/destination/${tour.countrySlug}/tour/${tour.slug}`}
                />
              </SwiperSlide>
            );
          })}
        </BlockSlider>
      </RevealContainerAnimation>
    </div>
  );
};

export default TripSelection;
