import SectionHeading from '../../shared/common/SectionHeading/SectionHeading';
import Section from '../../shared/Section/Section';
import styles from './FloatingImages.module.scss';
import Image from './Image/Image';
import clsx from 'clsx';
import { SwiperSlide } from 'swiper/react';
import BlockSlider from '../../shared/common/BlockSlider/BlockSlider';
import { Image as SanityImage } from '../../../sanity/types/common';
import { getImageUrl } from '../../../sanity/helper';
import { State } from '../../../sanity/types/state';
import { useInView } from 'react-intersection-observer';
import RevealContainerAnimation from '../../shared/common/AnimationConatiners/RevealContainerAnimation';
import StaggerCustom from '../../shared/common/AnimationConatiners/StaggerCustom';

const FloatingImages = ({
  data,
  details,
}: {
  data: SanityImage[];
  title: string;
  details: State;
}) => {
  const arr = data ? data : null;
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.3,
  });
  return (
    <div className={styles.floatingImages} ref={ref}>
      <SectionHeading>{details?.secondaBannerHeading}</SectionHeading>
      <Section className={styles.section}>
        {arr?.slice(0, 5).map((item, index) => {
          return (
            <StaggerCustom
              index={index + 1}
              inView={inView}
              staggerDelay={
                index === 2 ? 0 : index === 1 || index === 3 ? 0.4 : 0.6
              }
              key={index}
            >
              <Image
                className={clsx(
                  index === 2 ? styles.big : '',
                  (index === 1 && styles.spacingTop) ||
                    (index === 3 && styles.spacingTop)
                )}
                key={index}
                image={getImageUrl(item)}
              />
            </StaggerCustom>
          );
        })}
      </Section>
      <RevealContainerAnimation>
        <div className={styles.mobileSlider}>
          <BlockSlider>
            {arr?.slice(0, 7).map((item, index) => {
              return (
                <SwiperSlide key={index} className={styles.slider}>
                  <Image
                    className={clsx(index % 2 && styles.spacingTop)}
                    image={getImageUrl(item)}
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

export default FloatingImages;
