import styles from './DreamTour.module.scss';
import Flex from '../../Flex/Flex';
import { P, Text } from '../../Text/Text';
import { Link } from 'react-router-dom';
import Call from '../../../../assets/icons/Call';
import { ColorsEnum } from '../../../../enums/ColorsEnum';
import Mail from '../../../../assets/icons/Mail';
import Section from '../../Section/Section';
import image from '../../../../assets/images/2.jpg';
import bg from '../../../../assets/images/dreamBg.png';
import clsx from 'clsx';
import { RoutesEnum } from '../../../../enums/RouteEnums';
import LinkButton from '../../LinkButton/LinkButton';
import { SwagatmInfoEnum } from '../../../../enums/SwagatamInfo';
import RevealContainerAnimation from '../AnimationConatiners/RevealContainerAnimation';

const DreamTour = () => {
  return (
    <RevealContainerAnimation>
      <Section className={styles.dreamTour}>
        <Flex
          justifyContent="space-between"
          gap="16px"
          className={styles.innerWrap}
        >
          <Flex className={styles.left} direction="column">
            <Text fontSize={54} fontWeight="medium" className={styles.heading}>
              Want to hash out a few more details? Speak to our experts.
            </Text>
            <div className={clsx(styles.image, styles.mobileImage)}>
              <div>
                <img src={image} alt="image" />
              </div>
            </div>
            <Flex direction="column" gap="20px" className={styles.links}>
              <Link
                to={`tel:${SwagatmInfoEnum.EXPERT_NUMBER}`}
                className={styles.link}
              >
                <Call />
                <P color={ColorsEnum.Neutral900} fontWeight="medium">
                  {SwagatmInfoEnum.EXPERT_NUMBER}
                </P>
              </Link>
              <Link
                to={`mailto:${SwagatmInfoEnum.BUSINESS_EMAIL}`}
                className={styles.link}
              >
                <Mail />
                <P fontWeight="medium" color={ColorsEnum.Neutral900}>
                  {SwagatmInfoEnum.BUSINESS_EMAIL}
                </P>
              </Link>
            </Flex>

            <LinkButton href={RoutesEnum.CONTACT} variant="outlined-black">
              Reach out to us
            </LinkButton>
          </Flex>
          <div className={clsx(styles.image, styles.deskImage)}>
            <img className={styles.shapebg} src={bg} alt="bg" />

            <div>
              <img src={image} alt="image" />
            </div>
          </div>
        </Flex>
      </Section>
    </RevealContainerAnimation>
  );
};

export default DreamTour;
