import Flex from '../../shared/Flex/Flex';
import styles from './Awards.module.scss';
import SectionHeading from '../../shared/common/SectionHeading/SectionHeading';
import Section from '../../shared/Section/Section';
import { Image } from '../../../sanity/types/common';
import { getImageUrl } from '../../../sanity/helper';
import RevealContainerAnimation from '../../shared/common/AnimationConatiners/RevealContainerAnimation';
import StaggerAnimation from '../../shared/common/AnimationConatiners/StaggerAnimation';
import { useInView } from 'react-intersection-observer';

interface Props {
  awards?: Image[] | null;
}
const Awards: React.FC<Props> = ({ awards }) => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });
  return (
    <div ref={ref}>
      <SectionHeading>Our accolades and recognition</SectionHeading>
      <RevealContainerAnimation>
        <Section>
          <Flex
            justifyContent="space-between"
            gap="32px"
            alignItems="center"
            className={styles.awards}
          >
            {awards?.map((award: Image, index: number) => {
              return (
                <StaggerAnimation key={index} index={index} inView={inView}>
                  <div key={index}>
                    <img src={getImageUrl(award)} alt="image" />
                  </div>
                </StaggerAnimation>
              );
            })}
          </Flex>
        </Section>
      </RevealContainerAnimation>
    </div>
  );
};

export default Awards;
