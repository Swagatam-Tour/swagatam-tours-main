import { useState } from 'react';
import { SwiperSlide } from 'swiper/react';
import BlockSlider from '../../shared/common/BlockSlider/BlockSlider';
import SectionHeading from '../../shared/common/SectionHeading/SectionHeading';
import styles from './RegionsSlider.module.scss';
import Tabs from '../../shared/common/Tabs/Tabs';
import SmallCard from '../../shared/common/SliderCards/SmallCard/SmallCard';
import { State } from '../../../sanity/types/state';
import { getImageUrl } from '../../../sanity/helper';
import RevealContainerAnimation from '../../shared/common/AnimationConatiners/RevealContainerAnimation';

interface Props {
  data: State[] | null;
  countryName: string;
}
const RegionsSlider: React.FC<Props> = ({ data, countryName }) => {
  const [activeTab, setActiveTab] = useState<string>('');

  const allTabs = [
    { label: 'North India', value: 'northIndia' },
    { label: 'East India', value: 'eastIndia' },
    { label: 'West India', value: 'westIndia' },
    { label: 'South India', value: 'southIndia' },
  ];

  // Filter tabs to include only those with available data
  const availableTabs = allTabs.filter((tab) =>
    data?.some((state) => state.region === tab.value)
  );

  // Set the first available tab as the default active tab
  if (!activeTab && availableTabs.length > 0) {
    setActiveTab(availableTabs[0].value);
  }

  // Filter states based on the selected region
  const filteredTours = data?.filter((state) => state.region === activeTab);

  const handleTabChange = (value: string | number) => {
    setActiveTab(value as string); // Update the active tab
  };

  const heading = ` Which part of ${countryName} is calling you?`;

  return (
    <div className={styles.regionSlider}>
      <SectionHeading>{heading}</SectionHeading>
      <RevealContainerAnimation>
        <Tabs
          tabs={availableTabs}
          onTabChange={handleTabChange}
          className={styles.tabs}
        />
        <BlockSlider hasPagination>
          {filteredTours?.map((state, index) => (
            <SwiperSlide key={index} className={styles.slider}>
              <SmallCard
                image={getImageUrl(state.image.asset)}
                title={state.title}
                description={state.description}
                tag={state.tag}
                href={`/destination/${state.countrySlug}/${state.slug}`}
              />
            </SwiperSlide>
          ))}
        </BlockSlider>
      </RevealContainerAnimation>
    </div>
  );
};

export default RegionsSlider;
