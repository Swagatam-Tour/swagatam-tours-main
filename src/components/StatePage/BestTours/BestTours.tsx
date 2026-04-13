import { SwiperSlide } from 'swiper/react';
import BlockSlider from '../../shared/common/BlockSlider/BlockSlider';
import styles from './BestTours.module.scss';
import SectionHeading from '../../shared/common/SectionHeading/SectionHeading';
import SmallCard from '../../shared/common/SliderCards/SmallCard/SmallCard';
import { Tour } from '../../../sanity/types/tour';
import { getImageUrl } from '../../../sanity/helper';
import { State } from '../../../sanity/types/state';
import RevealContainerAnimation from '../../shared/common/AnimationConatiners/RevealContainerAnimation';

const BestTours = ({
  data,
  details,
}: {
  data: Tour[];
  title: string;
  details: State;
}) => {
  return (
    <div className={styles.bestTours}>
      <SectionHeading>{details?.fourthBannerHeading}</SectionHeading>
      <RevealContainerAnimation>
        <BlockSlider hasPagination>
          {data?.map((tour: Tour) => {
            return (
              <SwiperSlide key={tour.title} className={styles.slider}>
                <SmallCard
                  image={getImageUrl(tour?.thumbnail)}
                  title={tour?.title}
                  description={tour?.description}
                  tag={tour?.tourTag}
                  href={`/destination/${details.countrySlug}/tour/${tour?.slug}`}
                />
              </SwiperSlide>
            );
          })}
        </BlockSlider>
      </RevealContainerAnimation>
    </div>
  );
};

export default BestTours;
