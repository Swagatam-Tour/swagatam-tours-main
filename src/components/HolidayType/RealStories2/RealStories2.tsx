import { useDispatch, useSelector } from 'react-redux';
import BigRatingCount from '../../shared/common/BigRatingCount/BigRatingCount';
import SectionHeading from '../../shared/common/SectionHeading/SectionHeading';
import Flex from '../../shared/Flex/Flex';
import styles from './RealStories2.module.scss';
import { RootState } from '../../../store/store';
import { useState } from 'react';
import TrustpilotCardV1 from '../../shared/common/TrustpilotCardV1/TrustpilotCardV1';
import { setOpenTrustpilotModal } from '../../../store/slices/trustpilotSlice';
import LinkButton from '../../shared/LinkButton/LinkButton';
import Modal from '../../shared/common/Modal/Modal';
import TrustPilotGallery from '../../shared/common/TrustPilotGallery/TrustPilotGallery';
import { H2 } from '../../shared/Text/Text';
import CurveSlider from '../../shared/common/CurveSlider/CurveSlider';
import { SwiperSlide } from 'swiper/react';
import clsx from 'clsx';
import { Review, TrustPilotReview } from '../../../sanity/types/trustPilot';
import { getImageUrl } from '../../../sanity/helper';
import { AnimatePresence } from 'framer-motion';
import RevealOpacityAnimation from '../../shared/common/AnimationConatiners/RevealOpacityAnimation';
import RevealContainerAnimation from '../../shared/common/AnimationConatiners/RevealContainerAnimation';

interface Props {
  data?: TrustPilotReview[];
}
const RealStories2: React.FC<Props> = ({ data }) => {
  const dispatch = useDispatch();
  const isModalOpen = useSelector((state: RootState) => state.trustpilot);
  const [selectedReview, setSelectedReview] = useState<number>();
  const reviews = data?.[0];

  if (!reviews) return;

  return (
    <div className={styles.realStories2}>
      <SectionHeading>
        Don’t take our word for it;Trust our loyal travellers
      </SectionHeading>
      <RevealOpacityAnimation>
        <Flex className={styles.bigRating} justifyContent="center">
          <BigRatingCount rating={4.0} totalReviews={129} />
        </Flex>
      </RevealOpacityAnimation>
      <RevealContainerAnimation>
        <div className={clsx(styles.slider, styles.desktop)}>
          <CurveSlider
            data={reviews?.trustPilotReviews}
            slidesPerView={['auto', 'auto', 'auto']}
            spacing="0px"
          >
            {reviews?.trustPilotReviews
              ?.slice(0, 5)
              .map((item: Review, index: number) => {
                return (
                  <SwiperSlide
                    key={`${index}-${item.title}`}
                    className={styles.swiperSlider}
                  >
                    <TrustpilotCardV1
                      className={styles.card}
                      image={getImageUrl(item.bannerImage)}
                      title={item.title}
                      name={item.details.author}
                      date={item.createdAt}
                      openPictures={() => {
                        dispatch(setOpenTrustpilotModal(true));
                        setSelectedReview(index);
                      }}
                    />
                  </SwiperSlide>
                );
              })}
          </CurveSlider>
        </div>
        <div className={clsx(styles.slider, styles.mobile)}>
          {reviews?.trustPilotReviews
            ?.slice(0, 2)
            .map((item: Review, index: number) => {
              return (
                <TrustpilotCardV1
                  key={index}
                  className={styles.card}
                  image={getImageUrl(item.bannerImage)}
                  title={item.title}
                  name={item.details.author}
                  date={item.createdAt}
                  openPictures={() => {
                    dispatch(setOpenTrustpilotModal(true));
                    setSelectedReview(index);
                  }}
                />
              );
            })}
        </div>
      </RevealContainerAnimation>

      <Flex
        alignItems="center"
        justifyContent="center"
        className={styles.button}
      >
        <LinkButton
          href="https://www.tripadvisor.in/Attraction_Review-g304551-d21012003-Reviews-Swagatam_Tours_India-New_Delhi_National_Capital_Territory_of_Delhi.html"
          target
          variant="outlined"
        >
          Read more stories
        </LinkButton>
      </Flex>
      <AnimatePresence initial={false}>
        {isModalOpen && selectedReview !== undefined && (
          <Modal
            heading={
              <H2 fontWeight="medium" className={styles.imageHeading}>
                {reviews?.trustPilotReviews?.[selectedReview]?.title}
              </H2>
            }
            onClose={() => dispatch(setOpenTrustpilotModal(false))}
          >
            <TrustPilotGallery
              selectedReview={reviews?.trustPilotReviews?.[selectedReview]}
            />
          </Modal>
        )}
      </AnimatePresence>
    </div>
  );
};

export default RealStories2;
