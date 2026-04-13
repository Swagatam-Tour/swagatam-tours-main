import SectionHeading from '../../shared/common/SectionHeading/SectionHeading';
import StoriesSlider from '../../shared/common/StoriesSlider/StoriesSlider';
import styles from './TripStories.module.scss';
import rating from '../../../assets/images/rating.png';
import { P } from '../../shared/Text/Text';
import { ColorsEnum } from '../../../enums/ColorsEnum';
import RevealContainerAnimation from '../../shared/common/AnimationConatiners/RevealContainerAnimation';
import { useGetTrustPilotReviews } from '../../../hooks/trustpilot/useGetTrustPilotReviews';
import RevealOpacityAnimation from '../../shared/common/AnimationConatiners/RevealOpacityAnimation';
const TripStories = () => {
  const { data: trustPilotReviews, isLoading } = useGetTrustPilotReviews();

  if (isLoading) return;

  return (
    <div className={styles.stories}>
      <SectionHeading className={styles.heading}>
        Stories from our sojourns
      </SectionHeading>
      <RevealOpacityAnimation>
        <div className={styles.block}>
          <img src={rating} alt="image" />
          <P color={ColorsEnum.Neutral300}>Over 500+ reviews</P>
        </div>
      </RevealOpacityAnimation>
      <RevealContainerAnimation>
        <StoriesSlider trustPilotReviews={trustPilotReviews} />
      </RevealContainerAnimation>
    </div>
  );
};

export default TripStories;
