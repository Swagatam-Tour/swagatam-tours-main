import { useState } from 'react';
import CurveSlider from '../../shared/common/CurveSlider/CurveSlider';
import SectionHeading from '../../shared/common/SectionHeading/SectionHeading';
import Flex from '../../shared/Flex/Flex';
import LinkButton from '../../shared/LinkButton/LinkButton';
import styles from './DestinationSlider.module.scss';
import { SwiperSlide } from 'swiper/react';
import Card from './Card/Card';
import { getImageUrl } from '../../../sanity/helper';
import { State } from '../../../sanity/types/state';
import RevealContainerAnimation from '../../shared/common/AnimationConatiners/RevealContainerAnimation';
import { useGetCountryByName } from '../../../hooks/countryAndState/useGetCountryByName';

const DestinationSlider = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const landingCountry = 'india';
  const { data: defaultCountry, isLoading } =
    useGetCountryByName(landingCountry);

  const country = defaultCountry?.[0] || null;

  const data = country?.states
    ?.filter((state: any) => state.topView)
    .sort((a: any, b: any) => a.order - b.order);

  if (isLoading || !data) return null;

  return (
    <div className={styles.statesSlider}>
      <SectionHeading isBrown className={styles.heading}>
        The perfect destination is where you go
      </SectionHeading>
      <RevealContainerAnimation>
        <CurveSlider
          spacing="0"
          slidesPerView={['auto', 'auto', 'auto']}
          setActiveIndex={(index: number) => setActiveIndex(index)}
          data={data}
        >
          {data?.map((state: State, index: number) => {
            return (
              <SwiperSlide key={index} className={styles.swiperSlide}>
                <Card
                  isActive={index === activeIndex}
                  image={getImageUrl(state.image)}
                  title={state.title}
                  description={state.description}
                  href={`/destination/${landingCountry}/${state.slug}`}
                />
              </SwiperSlide>
            );
          })}
        </CurveSlider>
      </RevealContainerAnimation>

      <Flex
        justifyContent="center"
        alignItems="center"
        className={styles.buttonWrap}
      >
        <LinkButton
          variant="outlined-white"
          href={`/destination/${landingCountry}`}
        >
          Plan Your next Indian Adventure
        </LinkButton>
      </Flex>
    </div>
  );
};

export default DestinationSlider;
