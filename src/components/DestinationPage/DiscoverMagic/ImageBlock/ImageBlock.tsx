import Flex from '../../../shared/Flex/Flex';
import styles from './ImageBlock.module.scss';
import Aircraft from '../../../../assets/icons/Aircraft';
import { H4, Text } from '../../../shared/Text/Text';
import Slider from '../Slider/Slider';
import { Image, SwagatamSection } from '../../../../sanity/types/common';
import { getImageUrl } from '../../../../sanity/helper';

const ImageBlock = ({
  image,
  galleryImages,
  swagatamSection,
}: {
  image: Image;
  galleryImages: Image[];
  swagatamSection: SwagatamSection;
}) => {
  return (
    <>
      <div className={styles.imageBlock}>
        <Flex direction="column" className={styles.content}>
          <Flex gap="24px" className={styles.text}>
            <Aircraft />
            <Flex direction="column" gap="16px">
              <H4>{swagatamSection?.firstHeading?.title}</H4>
              <Text fontSize={18} fontWeight="medium">
                {swagatamSection?.firstHeading?.description}
              </Text>
            </Flex>
          </Flex>
          <hr />
          <Flex gap="24px" className={styles.text}>
            <Aircraft />
            <Flex direction="column" gap="16px">
              <H4>{swagatamSection?.secondHeading?.title}</H4>
              <Text fontSize={18} fontWeight="medium">
                {swagatamSection?.secondHeading?.description}
              </Text>
            </Flex>
          </Flex>
        </Flex>
        <div className={styles.image}>
          <img src={getImageUrl(image)} alt="image" />
        </div>
      </div>
      <Slider className={styles.slider} images={galleryImages} />
    </>
  );
};

export default ImageBlock;
