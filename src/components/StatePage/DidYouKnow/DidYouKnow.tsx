import RevealContainerAnimation from '../../shared/common/AnimationConatiners/RevealContainerAnimation';
import Flex from '../../shared/Flex/Flex';
import { H3, H6 } from '../../shared/Text/Text';
import styles from './DidYouKnow.module.scss';

const DidYouKnow = () => {
  return (
    <div className={styles.didyouKnow}>
      <RevealContainerAnimation>
        <Flex
          direction="column"
          justifyContent="center"
          alignItems="center"
          gap="20px"
        >
          <H3 fontWeight="semibold">Only the best for you</H3>
          <H6 fontWeight="regular">
            Top-quality service with highly experienced travel executives.
            That’s 38 years of experience for you—nothing but the best.
          </H6>
        </Flex>
      </RevealContainerAnimation>
    </div>
  );
};

export default DidYouKnow;
