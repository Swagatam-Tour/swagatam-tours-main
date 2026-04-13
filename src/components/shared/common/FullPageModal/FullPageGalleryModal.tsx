import Flex from '../../Flex/Flex';
import styles from './FullPageGalleryModal.module.scss';
import Section from '../../Section/Section';
import Close from '../../../../assets/icons/Close';
import Tabs from '../Tabs/Tabs';
import { GalleryImages } from '../../../../sanity/types/tour';
import { useState } from 'react';
import { getImageUrl } from '../../../../sanity/helper';
import Image from '../../../TourPage/ImageGallery/Image/Image';
import { motion } from 'framer-motion';
import { modalsAnimation } from '../../../../constants/animations';
import clsx from 'clsx';
import RevealOpacityAnimation from '../AnimationConatiners/RevealOpacityAnimation';

interface Tabs {
  label: string;
  value: string;
}
interface Props {
  onClose?: () => void;
  tabs: Tabs[];
  defaultActiveTab: number;
  data?: GalleryImages[];
}
const FullPageGalleryModal: React.FC<Props> = ({ onClose, tabs, data }) => {
  const [activeTab, setActiveTab] = useState<string | number>('all');
  const getFilteredImages = (tabValue: string | number) => {
    return tabValue === 'all'
      ? data
      : data?.filter((item) => item?.category?.toLowerCase() === tabValue);
  };

  return (
    <motion.div
      initial="hidden"
      animate="visible"
      exit="exit"
      variants={modalsAnimation}
      className={styles.imagesGalleryModal}
    >
      <Section className={clsx(styles.topSection)}>
        <Flex
          justifyContent="space-between"
          alignItems="center"
          className={styles.header}
        >
          <div>
            <Tabs
              className={styles.tabs}
              tabs={tabs}
              onTabChange={(value) => {
                getFilteredImages(value);
                setActiveTab(value);
              }}
            />
          </div>
          <div className={styles.icon} onClick={onClose}>
            <Close />
          </div>
        </Flex>
      </Section>
      <Section className={styles.groupImages} lenisPrevent={true}>
        <RevealOpacityAnimation key={activeTab}>
          <div className={styles.gallery}>
            {getFilteredImages(activeTab)?.map((item, index) => (
              <Image key={index} image={getImageUrl(item.image)} />
            ))}
          </div>
        </RevealOpacityAnimation>
      </Section>
    </motion.div>
  );
};

export default FullPageGalleryModal;
