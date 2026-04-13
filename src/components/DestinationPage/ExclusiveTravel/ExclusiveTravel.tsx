import { SwiperSlide } from 'swiper/react';
import SectionHeading from '../../shared/common/SectionHeading/SectionHeading';
import SingleBlockSlider from '../../shared/common/SingleBlockSlider/SingleBlockSlider';
import styles from './ExclusiveTravel.module.scss';
import BigCard from '../../shared/common/SliderCards/BigCard/BigCard';
import { Tour } from '../../../sanity/types/tour';
import { getImageUrl } from '../../../sanity/helper';
import { Country } from '../../../sanity/types/country';
import RevealContainerAnimation from '../../shared/common/AnimationConatiners/RevealContainerAnimation';

interface Props {
  data: Tour[];
  countryName: string;
  detail: Country;
}
const ExclusiveTravel: React.FC<Props> = ({ data, detail }) => {
  return (
    <div className={styles.exclusiveSlider}>
      <SectionHeading>{detail?.seventhBannerHeading}</SectionHeading>
      <RevealContainerAnimation>
        <SingleBlockSlider
          hasNavigation
          navClassName={styles.navigation}
          sliderPerView={'auto'}
          spaceBetween={24}
          isFade={false}
        >
          {data?.map((tour, index) => {
            return (
              <SwiperSlide className={styles.slider} key={index}>
                <BigCard
                  image={getImageUrl(tour.thumbnail)}
                  title={tour.title}
                  subTtitle={tour.description}
                  tag={tour.tourTag}
                  href={`/destination/${detail.slug}/tour/${tour.slug}`}
                />
              </SwiperSlide>
            );
          })}
        </SingleBlockSlider>
      </RevealContainerAnimation>
    </div>
  );
};

export default ExclusiveTravel;
