import { SwiperSlide } from 'swiper/react';
import BlockSlider from '../../shared/common/BlockSlider/BlockSlider';
import SectionHeading from '../../shared/common/SectionHeading/SectionHeading';
import styles from './HolidayTypes.module.scss';
import SmallCard from '../../shared/common/SliderCards/SmallCard/SmallCard';
import dummyImage from '../../../assets/images/banner.png';
import { HolidayType } from '../../../sanity/types/holidayType';
import { getImageUrl } from '../../../sanity/helper';
import RevealContainerAnimation from '../../shared/common/AnimationConatiners/RevealContainerAnimation';
import { useGetHolidayTypes } from '../../../hooks/holidayTypes/useGetHolidayTypes';

const HolidayTypes = () => {
  const { data: holiday_types, isLoading } = useGetHolidayTypes();
  const data = holiday_types?.sort((a: any, b: any) => a.order - b.order);

  if (isLoading || !data) return;

  return (
    <div className={styles.holidayTypes}>
      <SectionHeading className={styles.heading}>
        Travel for all vibes, and tribes
      </SectionHeading>
      <RevealContainerAnimation>
        <BlockSlider>
          {data?.map((holidayType: HolidayType) => {
            return (
              <SwiperSlide key={holidayType._id} className={styles.slider}>
                <SmallCard
                  image={
                    holidayType.displayImage
                      ? getImageUrl(holidayType.displayImage)
                      : dummyImage
                  }
                  title={holidayType.title}
                  description={holidayType.description}
                  tag={holidayType.tag}
                  href={`/holiday-type/${holidayType.slug}`}
                />
              </SwiperSlide>
            );
          })}
        </BlockSlider>
      </RevealContainerAnimation>
    </div>
  );
};

export default HolidayTypes;
