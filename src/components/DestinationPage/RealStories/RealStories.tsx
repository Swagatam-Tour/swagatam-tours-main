import SectionHeading from '../../shared/common/SectionHeading/SectionHeading';
import TrustpilotCardV1 from '../../shared/common/TrustpilotCardV1/TrustpilotCardV1';
import Section from '../../shared/Section/Section';
import styles from './RealStories.module.scss';
import Flex from '../../shared/Flex/Flex';
import LinkButton from '../../shared/LinkButton/LinkButton';
import BigRatingCount from '../../shared/common/BigRatingCount/BigRatingCount';
import { useDispatch, useSelector } from 'react-redux';
import { setOpenTrustpilotModal } from '../../../store/slices/trustpilotSlice';
import { RootState } from '../../../store/store';
import { useState } from 'react';
import { H2 } from '../../shared/Text/Text';
import Modal from '../../shared/common/Modal/Modal';
import TrustPilotGallery from '../../shared/common/TrustPilotGallery/TrustPilotGallery';
import useScreenSize from '../../../hooks/useScreenSize';
import clsx from 'clsx';
import { getImageUrl } from '../../../sanity/helper';
import { Review, TrustPilotReview } from '../../../sanity/types/trustPilot';
import { AnimatePresence } from 'framer-motion';
import RevealOpacityAnimation from '../../shared/common/AnimationConatiners/RevealOpacityAnimation';
import RevealContainerAnimation from '../../shared/common/AnimationConatiners/RevealContainerAnimation';

interface Props {
  isBrownBg?: boolean;
  className?: string;
  data?: TrustPilotReview[];
}
const RealStories: React.FC<Props> = ({
  isBrownBg = false,
  className,
  data,
}) => {
  const dispatch = useDispatch();
  const isModalOpen = useSelector((state: RootState) => state.trustpilot);
  const [selectedReview, setSelectedReview] = useState<Review | undefined>();
  const isMobile = useScreenSize(768);
  const isSmallDesktop = useScreenSize(1199);

  const reviews = data?.[0].trustPilotReviews;

  if (!reviews) return;

  return (
    <div className={clsx(styles.realStories, className)}>
      <SectionHeading isBrown={isBrownBg} className={styles.heading}>
        Stories from our esteemed travellers
      </SectionHeading>
      <RevealOpacityAnimation>
        <Flex className={styles.bigRating} justifyContent="center">
          <BigRatingCount rating={4.0} totalReviews={129} />
        </Flex>
      </RevealOpacityAnimation>
      <RevealContainerAnimation>
        <Section className={styles.grid}>
          <Flex direction="column" gap="24px" className={styles.col}>
            {reviews?.slice(0, 2).map((item, _) => {
              return (
                <TrustpilotCardV1
                  key={item._id}
                  className={styles.card}
                  image={getImageUrl(item.bannerImage)}
                  title={item.title}
                  name={item.details.author}
                  date={item.createdAt}
                  openPictures={() => {
                    dispatch(setOpenTrustpilotModal(true));
                    const selectedReview = reviews.find(
                      (obj) => obj._id === item._id
                    );
                    setSelectedReview(selectedReview);
                  }}
                />
              );
            })}
          </Flex>
          {!isMobile && (
            <Flex direction="column" gap="24px" className={styles.col}>
              {reviews?.slice(2, 4).map((item, _) => {
                return (
                  <TrustpilotCardV1
                    key={item._id}
                    image={getImageUrl(item.bannerImage)}
                    title={item.title}
                    name={item.details.author}
                    date={item.createdAt}
                    openPictures={() => {
                      dispatch(setOpenTrustpilotModal(true));
                      const selectedReview = reviews.find(
                        (obj) => obj._id === item._id
                      );
                      setSelectedReview(selectedReview);
                    }}
                  />
                );
              })}
            </Flex>
          )}
          {!isMobile && !isSmallDesktop && (
            <Flex direction="column" gap="24px" className={styles.col}>
              {reviews?.slice(4, 6).map((item, _) => {
                return (
                  <TrustpilotCardV1
                    key={item._id}
                    image={getImageUrl(item.bannerImage)}
                    title={item.title}
                    name={item.details.author}
                    date={item.createdAt}
                    openPictures={() => {
                      dispatch(setOpenTrustpilotModal(true));
                      const selectedReview = reviews.find(
                        (obj) => obj._id === item._id
                      );
                      setSelectedReview(selectedReview);
                    }}
                  />
                );
              })}
            </Flex>
          )}
        </Section>
      </RevealContainerAnimation>

      <Flex
        alignItems="center"
        justifyContent="center"
        className={styles.button}
      >
        <LinkButton
          href="https://www.tripadvisor.in/Attraction_Review-g304551-d21012003-Reviews-Swagatam_Tours_India-New_Delhi_National_Capital_Territory_of_Delhi.html"
          variant={isBrownBg ? 'outlined-white' : 'outlined'}
          target
        >
          Read more on Trustpilot
        </LinkButton>
      </Flex>
      <AnimatePresence initial={false}>
        {isModalOpen && (
          <Modal
            heading={
              <H2 fontWeight="medium" className={styles.imageHeading}>
                {selectedReview ? selectedReview.title : ''}
              </H2>
            }
            onClose={() => {
              dispatch(setOpenTrustpilotModal(false));
              setSelectedReview(undefined);
            }}
          >
            <TrustPilotGallery
              selectedReview={selectedReview ? selectedReview : undefined}
            />
          </Modal>
        )}
      </AnimatePresence>
    </div>
  );
};

export default RealStories;
