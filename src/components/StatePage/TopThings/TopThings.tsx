import SectionHeading from '../../shared/common/SectionHeading/SectionHeading';
import Section from '../../shared/Section/Section';
import Image from './Image/Image';
import styles from './TopThings.module.scss';
import BlockSlider from '../../shared/common/BlockSlider/BlockSlider';
import { SwiperSlide } from 'swiper/react';
import { Tour } from '../../../sanity/types/tour';
import { getImageUrl } from '../../../sanity/helper';
import { State } from '../../../sanity/types/state';
import RevealContainerAnimation from '../../shared/common/AnimationConatiners/RevealContainerAnimation';
import StaggerAnimation from '../../shared/common/AnimationConatiners/StaggerAnimation';
import { useInView } from 'react-intersection-observer';

const TopThings = ({
  data,
  details,
}: {
  data: Tour[];
  title: string;
  slug: string;
  details: State;
}) => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.3,
  });
  return (
    <div className={styles.topThings} ref={ref}>
      <SectionHeading>{details?.sixthBannerHeading}</SectionHeading>
      <Section className={styles.gallery}>
        {data?.slice(0, 4).map((item: Tour, index) => {
          return (
            <StaggerAnimation index={index + 1} inView={inView} key={index}>
              <Image
                className={index % 2 ? styles.spacingTop : ''}
                key={index}
                image={getImageUrl(item.thumbnail)}
                text={item.title}
                description={item.description}
              />
            </StaggerAnimation>
          );
        })}
      </Section>
      <RevealContainerAnimation>
        <div className={styles.mobileSlider}>
          <BlockSlider>
            {data?.slice(0, 4).map((item: Tour, index) => {
              return (
                <SwiperSlide key={index} className={styles.slider}>
                  <Image
                    className={index % 2 ? styles.spacingTop : ''}
                    key={index}
                    image={getImageUrl(item.thumbnail)}
                    text={item.title}
                    description={item.description}
                  />
                </SwiperSlide>
              );
            })}
          </BlockSlider>
        </div>
      </RevealContainerAnimation>
    </div>
  );
};

export default TopThings;
