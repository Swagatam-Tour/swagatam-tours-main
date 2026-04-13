import styles from './Visionaries.module.scss';
import Section from '../../shared/Section/Section';
import SectionHeading from '../../shared/common/SectionHeading/SectionHeading';
import Flex from '../../shared/Flex/Flex';
import one from '../../../assets/images/visionaries/1.png';
import two from '../../../assets/images/visionaries/2.png';
import three from '../../../assets/images/visionaries/3.png';
import four from '../../../assets/images/visionaries/4.png';
import dummyImage from '../../../assets/images/notSure.png';

import { H2, H5, H6 } from '../../shared/Text/Text';
import { ColorsEnum } from '../../../enums/ColorsEnum';
import { Link } from 'react-router-dom';
import TrendDown from '../../../assets/icons/TrendDown';
import clsx from 'clsx';
import LinkButton from '../../shared/LinkButton/LinkButton';
import RevealContainerAnimation from '../../shared/common/AnimationConatiners/RevealContainerAnimation';

const Visionaries = () => {
  return (
    <div className={styles.visionaries}>
      <SectionHeading isBrown className={styles.heading}>
        Meet the Pioneers
      </SectionHeading>
      <RevealContainerAnimation>
        <Section>
          <Flex
            className={styles.wrapper}
            justifyContent="space-between"
            gap="16px"
            flexWrap="wrap"
          >
            <Flex direction="column" alignItems="center">
              <div className={styles.imageWrap}>
                <div className={styles.image}>
                  <img src={one} alt="image" />
                </div>
              </div>
              <H5 fontWeight="medium" color={ColorsEnum.Offwhite}>
                Pronab Sarkar
              </H5>
              <Flex gap="4px" alignItems="center" className={styles.know}>
                <Link target="_blank" to={''}>
                  Know More
                </Link>
                <TrendDown />
              </Flex>
            </Flex>
            <Flex direction="column" alignItems="center">
              <div className={styles.imageWrap}>
                <div className={styles.image}>
                  <img src={two} alt="image" />
                </div>
              </div>
              <H5 fontWeight="medium" color={ColorsEnum.Offwhite}>
                M.V. Hariharan
              </H5>
              <Flex gap="4px" alignItems="center" className={styles.know}>
                <Link
                  target="_blank"
                  to={
                    'https://www.linkedin.com/in/mullurkara-venkitaraman-hariharan-4034ab352'
                  }
                >
                  Know More
                </Link>
                <TrendDown />
              </Flex>
            </Flex>
            <Flex direction="column" alignItems="center">
              <div className={styles.imageWrap}>
                <div className={styles.image}>
                  <img src={three} alt="image" />
                </div>
              </div>
              <H5 fontWeight="medium" color={ColorsEnum.Offwhite}>
                R. Parthiban
              </H5>
              <Flex gap="4px" alignItems="center" className={styles.know}>
                <Link
                  target="_blank"
                  to={'https://www.linkedin.com/in/ranganathanparthiban'}
                >
                  Know More
                </Link>
                <TrendDown />
              </Flex>
            </Flex>
            <Flex direction="column" alignItems="center">
              <div className={styles.imageWrap}>
                <div className={styles.image}>
                  <img src={four} alt="image" />
                </div>
              </div>
              <H5 fontWeight="medium" color={ColorsEnum.Offwhite}>
                Achal Kumar Kochar
              </H5>
              <Flex gap="4px" alignItems="center" className={styles.know}>
                <Link target="_blank" to={''}>
                  Know More
                </Link>
                <TrendDown />
              </Flex>
            </Flex>
          </Flex>
          <Flex className={styles.bottomSection}>
            <Flex direction="column" gap="32px" className={styles.explore}>
              <H2 fontWeight="medium" color={ColorsEnum.Offwhite}>
                Redefining luxury travel in India
              </H2>
              <div className={clsx(styles.border, styles.mobile)}>
                <div className={clsx(styles.imageBlock)}>
                  <img src={dummyImage} alt="image" />
                </div>
              </div>

              <H6 fontWeight="medium" color={ColorsEnum.Neutral100}>
                Our mission is to revolutionise travel in India through a
                network of hyper-luxurious hotels and hospitality businesses.
                Deep cultural immersions, personalised itineraries, and curated
                sophisticated stays are how we marry sophistication with
                exploration.
              </H6>
              <LinkButton variant="outlined-white" href={`/destination/india/`}>
                Explore India
              </LinkButton>
            </Flex>
            <div className={clsx(styles.imageBlock, styles.desktop)}>
              <img src={dummyImage} alt="image" />
            </div>
          </Flex>
        </Section>
      </RevealContainerAnimation>
    </div>
  );
};

export default Visionaries;
