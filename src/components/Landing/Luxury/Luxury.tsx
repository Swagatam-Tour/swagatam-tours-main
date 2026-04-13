import SectionHeading from '../../shared/common/SectionHeading/SectionHeading';
import SingleBlockSlider from '../../shared/common/SingleBlockSlider/SingleBlockSlider';
import Flex from '../../shared/Flex/Flex';
import styles from './Luxury.module.scss';
import { H2, H6 } from '../../shared/Text/Text';
import LinkButton from '../../shared/LinkButton/LinkButton';
import Section from '../../shared/Section/Section';
import disc from '../../../assets/images/disc2.svg';
import { SwiperSlide } from 'swiper/react';
import BigCard from '../../shared/common/SliderCards/BigCard/BigCard';
import { RoutesEnum } from '../../../enums/RouteEnums';
import { Tour } from '../../../sanity/types/tour';
import { getImageUrl } from '../../../sanity/helper';
import { State } from '../../../sanity/types/state';
import opulentImage from '../../../assets/images/opulentExperiences.jpg';
import { motion, useScroll, useTransform } from 'framer-motion';
import RevealContainerAnimation from '../../shared/common/AnimationConatiners/RevealContainerAnimation';
import { useGetCountryByName } from '../../../hooks/countryAndState/useGetCountryByName';

interface TourWithState extends Tour {
  stateName: string;
}
const Luxury = () => {
  const landingCountry = 'india';
  const { data: defaultCountry, isLoading } =
    useGetCountryByName(landingCountry);

  // Track scroll position
  const { scrollYProgress } = useScroll();

  // Map scroll progress to rotation angle
  const rotate = useTransform(scrollYProgress, [0, 1], [0, 360]);

  const selectedCountry = defaultCountry?.length ? defaultCountry[0] : null;
  const featuredTours = selectedCountry?.states
    ? selectedCountry.states.flatMap(
        (state: State) =>
          state.tours
            ?.filter((tour) => tour.featured === true)
            .map((tour) => ({
              ...(tour as TourWithState),
              stateName: state.title,
              stateSlug: state.slug,
            })) || []
      )
    : [];

  if (!featuredTours || isLoading) return;

  return (
    <div className={styles.luxury}>
      {featuredTours.length && (
        <SectionHeading isBrown className={styles.heading}>
          Travel with timeless elegance
        </SectionHeading>
      )}
      <RevealContainerAnimation>
        <Section>
          <SingleBlockSlider>
            {featuredTours?.map((tour: TourWithState, index) => {
              return (
                <SwiperSlide key={`${tour.title}-${index}`}>
                  <BigCard
                    hasArrow={false}
                    isDarkBg
                    image={getImageUrl(tour.thumbnail)}
                    title={`${tour.title} , ${tour.stateName}`}
                    href={`/destination/${tour.countrySlug}/tour/${tour?.slug}`}
                    // tag="Tag" "This is not present in design"
                  />
                </SwiperSlide>
              );
            })}
          </SingleBlockSlider>

          <Flex className={styles.whySwagatam} gap="76px">
            <div className={styles.imageWrap}>
              <img alt="image" src={opulentImage} />
            </div>
            <div className={styles.content}>
              <H2 fontWeight="medium">
                Where sophistication and adventure collide
              </H2>
              <H6 fontWeight="medium">
                Our selection of luxury hotels provide best-in-class
                hospitality, determined to turn every experience into an
                unforgettable memory.
              </H6>
              <LinkButton
                href={RoutesEnum.OURSTORY}
                className={styles.button}
                variant="outlined-white"
              >
                Why choose Swagatam
              </LinkButton>
            </div>

            <motion.img
              style={{ rotate }}
              src={disc}
              alt="image"
              className={styles.disc}
            />
          </Flex>
        </Section>
      </RevealContainerAnimation>
    </div>
  );
};

export default Luxury;
