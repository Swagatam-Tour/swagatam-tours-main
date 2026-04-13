import { useEffect, useMemo, useState } from 'react';
import { SwiperSlide } from 'swiper/react';
import BlockSlider from '../../shared/common/BlockSlider/BlockSlider';
import SectionHeading from '../../shared/common/SectionHeading/SectionHeading';
import styles from './UnforgettableToursSlider.module.scss';
import Tabs from '../../shared/common/Tabs/Tabs';
import SmallCard from '../../shared/common/SliderCards/SmallCard/SmallCard';
import { State } from '../../../sanity/types/state';
import { getImageUrl } from '../../../sanity/helper';
import { Country } from '../../../sanity/types/country';
import RevealContainerAnimation from '../../shared/common/AnimationConatiners/RevealContainerAnimation';

interface Props {
  countryName?: string;
  data: State[] | null;
  detail: Country;
}
const UnforgettableTours: React.FC<Props> = ({ data, detail }) => {
  const [activeTab, setActiveTab] = useState<string>('');

  // Flatten and clean tour data
  const tourData = useMemo(() => {
    return data
      ?.flatMap((state) => state.tours)
      .filter((tour) => tour !== null);
  }, [data]);
  // const tourData = TourdummyData;

  // Tabs configuration
  const tabsData = [
    { label: 'Most Travelled', value: 'mostTravelled' },
    { label: 'Cultural Odysseys', value: 'culturalOdysseys' },
    { label: 'Nautical Adventures', value: 'nauticalAdventures' },
    { label: 'Luxury Getaways', value: 'luxuryGateways' },
    { label: 'Adventure Trails', value: 'adventureTrails' },
  ];

  // Filter tabs with available tours
  const getAvailableTabs = () => {
    return tabsData.filter((tab) =>
      tourData?.some((tour) => tour.category?.includes(tab.value))
    );
  };

  // Automatically set the first tab as active
  useEffect(() => {
    const availableTabs = getAvailableTabs();
    if (availableTabs.length > 0 && !activeTab) {
      setActiveTab(availableTabs[0].value);
    }
  }, [tourData, activeTab]);

  // Recalculate tours based on the active tab
  const filteredTours = useMemo(() => {
    return tourData?.filter((tour) => tour?.category?.includes(activeTab));
  }, [tourData, activeTab]);

  const handleTabChange = (value: any) => {
    setActiveTab(value);
  };

  if (!filteredTours?.length) return null;

  return (
    <div className={styles.unforgettableTours}>
      <SectionHeading>{detail?.secondBannerHeading}</SectionHeading>
      <RevealContainerAnimation>
        <Tabs
          tabs={getAvailableTabs()}
          onTabChange={handleTabChange}
          className={styles.tabs}
        />
        <BlockSlider hasPagination key={activeTab}>
          {filteredTours?.map((tour, index) => (
            <SwiperSlide key={index} className={styles.slider}>
              <SmallCard
                image={getImageUrl(tour.thumbnail)}
                title={tour.title}
                description={tour.description}
                tag={tour.tourTag}
                href={`/destination/${detail.slug}/tour/${tour.slug}`}
              />
            </SwiperSlide>
          ))}
        </BlockSlider>
      </RevealContainerAnimation>
    </div>
  );
};

export default UnforgettableTours;
