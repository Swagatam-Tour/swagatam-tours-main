import clsx from 'clsx';
import { H2 } from '../../Text/Text';
import styles from './SectionHeading.module.scss';
import Flex from '../../Flex/Flex';
import image from '../../../../assets/images/singleorange-line.png';
import brownImage from '../../../../assets/images/singlebrown-line.png';
import RevealContainerAnimation from '../AnimationConatiners/RevealContainerAnimation';

interface Props {
  className?: string;
  stars?: boolean;
  children: React.ReactNode | string;
  isBrown?: boolean;
}
const SectionHeading: React.FC<Props> = ({
  className,
  children,
  isBrown = false,
}) => {
  const splitResult =
    typeof children === 'string'
      ? children.includes(';')
        ? children.split(';').map((item) => item.trim())
        : [children]
      : null;

  return (
    <RevealContainerAnimation>
      <Flex
        justifyContent="center"
        alignItems="center"
        gap="48px"
        className={clsx(styles.sectionHeading, className)}
      >
        <img
          src={isBrown ? brownImage : image}
          alt="image"
          className={styles.leftImage}
        />
        <H2 fontWeight="medium" className={clsx(styles.heading)}>
          {splitResult?.map((heading, index) => {
            return <span key={index}>{heading}</span>;
          })}
        </H2>

        <img
          src={isBrown ? brownImage : image}
          alt="image"
          className={styles.rightImage}
        />
      </Flex>
    </RevealContainerAnimation>
  );
};

export default SectionHeading;
