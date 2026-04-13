import { Image, SwagatamSection } from '../../../sanity/types/common';
import RevealContainerAnimation from '../../shared/common/AnimationConatiners/RevealContainerAnimation';
import SectionHeading from '../../shared/common/SectionHeading/SectionHeading';
import Section from '../../shared/Section/Section';
import styles from './DiscoverMagic.module.scss';
import ImageBlock from './ImageBlock/ImageBlock';

interface Props {
  mainImage: Image;
  galleryImages: Image[];
  swagatamSection: SwagatamSection;
}
const DiscoverMagic: React.FC<Props> = ({
  mainImage,
  galleryImages,
  swagatamSection,
}) => {
  return (
    <div className={styles.discoverMagic}>
      <SectionHeading isBrown className={styles.heading}>
        {swagatamSection?.mainHeading}
      </SectionHeading>
      <RevealContainerAnimation>
        <Section>
          <ImageBlock
            image={mainImage}
            galleryImages={galleryImages}
            swagatamSection={swagatamSection}
          />
        </Section>
      </RevealContainerAnimation>
    </div>
  );
};

export default DiscoverMagic;
