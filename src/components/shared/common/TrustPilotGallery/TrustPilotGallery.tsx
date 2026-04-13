import clsx from 'clsx';
import Section from '../../Section/Section';
import { H5, P } from '../../Text/Text';
import styles from './TrustPilotGallery.module.scss';
import { Review } from '../../../../sanity/types/trustPilot';
import { getImageUrl } from '../../../../sanity/helper';
import { useEffect } from 'react';

interface Props {
  selectedReview: Review | undefined;
  className?: string;
}
const TrustPilotGallery: React.FC<Props> = ({ selectedReview, className }) => {
  useEffect(() => {
    if (selectedReview) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [selectedReview]);

  if (!selectedReview) return;
  return (
    <Section className={clsx(styles.realModal, className)}>
      <div className={styles.name}>
        <H5>{selectedReview.details.author}</H5>
        <P fontWeight="regular">{selectedReview.details.createdAt}</P>
      </div>
      <div className={styles.images}>
        {selectedReview.images.map((image, index) => {
          return (
            <div key={index}>
              <img src={getImageUrl(image)} alt="image" />
            </div>
          );
        })}
      </div>
    </Section>
  );
};

export default TrustPilotGallery;
