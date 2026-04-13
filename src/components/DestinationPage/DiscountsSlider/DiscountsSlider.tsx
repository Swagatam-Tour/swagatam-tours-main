import { SwiperSlide } from 'swiper/react';
import SectionHeading from '../../shared/common/SectionHeading/SectionHeading';
import SingleBlockSlider from '../../shared/common/SingleBlockSlider/SingleBlockSlider';
import Section from '../../shared/Section/Section';
import styles from './DiscountsSlider.module.scss';
import BigCard from '../../shared/common/SliderCards/BigCard/BigCard';
import { Tour } from '../../../sanity/types/tour';
import { getImageUrl } from '../../../sanity/helper';
import { Country } from '../../../sanity/types/country';
import RevealContainerAnimation from '../../shared/common/AnimationConatiners/RevealContainerAnimation';

interface Props {
  data: Tour[];
  detail: Country;
}
const DiscountsSlider: React.FC<Props> = ({ data, detail }) => {
  return (
    <div className={styles.discountsSlider}>
      <SectionHeading>{detail?.thirdBannerHeading}</SectionHeading>
      <RevealContainerAnimation>
        <Section>
          <SingleBlockSlider
            hasNavigation
            navClassName={styles.navigation}
            sliderPerView={2}
          >
            {data?.map((item, index: number) => {
              return (
                <SwiperSlide key={index}>
                  <BigCard
                    image={getImageUrl(item.thumbnail)}
                    title={item.title}
                    subTtitle={item.description}
                    href={`/destination/${detail.slug}/tour/${item.slug}`}
                    tag={item.tourTag}
                  />
                </SwiperSlide>
              );
            })}
          </SingleBlockSlider>
        </Section>
      </RevealContainerAnimation>
    </div>
  );
};

export default DiscountsSlider;
