import { SwiperSlide } from 'swiper/react';
import SectionHeading from '../../shared/common/SectionHeading/SectionHeading';
import SingleBlockSlider from '../../shared/common/SingleBlockSlider/SingleBlockSlider';
import styles from './SimilarTravel.module.scss';
import BigCard from '../../shared/common/SliderCards/BigCard/BigCard';
import { useParams } from 'react-router-dom';
import { getImageUrl } from '../../../sanity/helper';
import RevealContainerAnimation from '../../shared/common/AnimationConatiners/RevealContainerAnimation';

interface Props {
  data?: any;
}
const SimilarTravel: React.FC<Props> = ({ data }) => {
  const param = useParams();
  const stateList = data?.[0];

  const similarStateList = stateList?.states?.filter(
    (state: any) => state.slug !== param.state
  );
  const currentState = stateList?.states?.filter(
    (state: any) => state.slug == param.state
  );
  const heading = ` Not in the mood for ${currentState?.[0]?.title}? Explore other
        destinations in India`;

  if (!similarStateList || !currentState) return;

  return (
    <div className={styles.similarTravel}>
      <SectionHeading>{heading}</SectionHeading>
      <RevealContainerAnimation>
        <SingleBlockSlider
          hasNavigation
          navClassName={styles.navigation}
          sliderPerView={'auto'}
          spaceBetween={24}
          isFade={false}
        >
          {similarStateList?.map((state: any, index: any) => (
            <SwiperSlide className={styles.slider} key={`${state.id}-${index}`}>
              <BigCard
                href={`/destination/${param.destination}/${state.slug}`}
                image={getImageUrl(state.image)}
                title={state.title}
                subTtitle={state.description}
                // tag="Tag"
              />
            </SwiperSlide>
          ))}
        </SingleBlockSlider>
      </RevealContainerAnimation>
    </div>
  );
};

export default SimilarTravel;
