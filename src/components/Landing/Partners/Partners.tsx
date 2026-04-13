import Flex from '../../shared/Flex/Flex';
import styles from './Partners.module.scss';
import { Image } from '../../../sanity/types/common';
import { getImageUrl } from '../../../sanity/helper';
import SectionHeading from '../../shared/common/SectionHeading/SectionHeading';
import Section from '../../shared/Section/Section';
import { useInView } from 'react-intersection-observer';
import StaggerAnimation from '../../shared/common/AnimationConatiners/StaggerAnimation';
import RevealContainerAnimation from '../../shared/common/AnimationConatiners/RevealContainerAnimation';

const Partners = ({ clients }: { clients: Image[] | null | undefined }) => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });
  return (
    <div>
      <SectionHeading>Prestigious Partnerships</SectionHeading>
      <RevealContainerAnimation>
        <Section ref={ref}>
          <Flex
            justifyContent="space-between"
            gap="32px"
            alignItems="center"
            className={styles.partners}
          >
            {clients?.map((client: Image, index: number) => {
              return (
                <StaggerAnimation index={index} inView={inView} key={index}>
                  <img src={getImageUrl(client)} alt="image" />
                </StaggerAnimation>
              );
            })}
          </Flex>
        </Section>
      </RevealContainerAnimation>
    </div>
  );
};

export default Partners;
