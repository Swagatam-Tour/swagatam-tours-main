import styles from './ImageGallery.module.scss';
import Image from './Image/Image';
import GridDots from '../../../assets/icons/GridDots';
import { P } from '../../shared/Text/Text';
import { useEffect, useState } from 'react';
import { Tour } from '../../../sanity/types/tour';
import { getImageUrl } from '../../../sanity/helper';
import FullPageGalleryModal from '../../shared/common/FullPageModal/FullPageGalleryModal';
import { AnimatePresence } from 'framer-motion';

interface Props {
  tour: Tour | null;
}
const ImageGallery: React.FC<Props> = ({ tour }) => {
  const [isModalOpen, setIsModalOPen] = useState<boolean>(false);
  const thumbnail = tour?.thumbnail;
  const images = tour?.images;

  // Create a unique set of categories from the data
  const categories = [...new Set(images?.map((item) => item.category))];
  const allImagesTab = {
    label: `All Images (${images?.length})`,
    value: 'all',
  };

  const tabs = [
    allImagesTab,
    ...categories.map((category) => ({
      label: `${category} (${
        images?.filter((item) => item.category === category).length
      })`,
      value: category?.toLowerCase() || '',
    })),
  ];

  useEffect(() => {
    if (isModalOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isModalOpen]);

  return (
    <>
      <div className={styles.imageGallery}>
        <Image image={getImageUrl(thumbnail)} />
        {images?.slice(0, 4).map((item, index) => {
          return <Image key={index} image={getImageUrl(item.image)} />;
        })}
        {images && images.length > 0 && (
          <div className={styles.cta} onClick={() => setIsModalOPen(true)}>
            <GridDots />
            <P>View {images.length} more photos</P>
          </div>
        )}
      </div>
      <AnimatePresence initial={false}>
        {isModalOpen && images && images?.length > 0 && (
          <FullPageGalleryModal
            tabs={tabs || []}
            onClose={() => setIsModalOPen(false)}
            defaultActiveTab={1}
            data={images}
          />
        )}
      </AnimatePresence>
    </>
  );
};

export default ImageGallery;
