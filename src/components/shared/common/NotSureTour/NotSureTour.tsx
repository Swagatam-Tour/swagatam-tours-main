import styles from './NotSureTour.module.scss';
import Flex from '../../Flex/Flex';
import { H6, Text } from '../../Text/Text';
import { ColorsEnum } from '../../../../enums/ColorsEnum';
import Section from '../../Section/Section';
import notSure from '../../../../assets/images/1.jpg';
import notSureBg from '../../../../assets/images/shapesBg.png';

import clsx from 'clsx';
import LinkButton from '../../LinkButton/LinkButton';
import { useDispatch } from 'react-redux';
import { setIsCraftTripVisible } from '../../../../store/slices/craftTripSlice';
import RevealContainerAnimation from '../AnimationConatiners/RevealContainerAnimation';

interface Props {
  heading?: string | any;
  body?: string;
  ctaText?: string;
}
const NotSureTour: React.FC<Props> = ({
  heading = ' Have trouble finding the perfect getaway? We’re here to help.',
  body = '  Help us get to know you and your preferences better through a quick questionnaire and we’ll prepare the perfect itinerary for you.',
  ctaText = 'Craft a Trip',
}) => {
  const dispatch = useDispatch();

  return (
    <RevealContainerAnimation>
      <Section className={styles.notSure}>
        <Flex
          justifyContent="space-between"
          gap="16px"
          className={styles.innerWrap}
        >
          <Flex className={styles.left} direction="column">
            <Text fontSize={54} fontWeight="medium" className={styles.heading}>
              {heading}
            </Text>
            <Flex direction="column" gap="20px" className={styles.links}>
              <H6 color={ColorsEnum.Neutral900} fontWeight="medium">
                {body}
              </H6>
            </Flex>

            <LinkButton
              onClick={() => dispatch(setIsCraftTripVisible(true))}
              variant="outlined-black"
              className={styles.button}
            >
              {ctaText}
            </LinkButton>
          </Flex>
          <div className={clsx(styles.image, styles.deskImage)}>
            <img className={styles.shapebg} src={notSureBg} alt="bg" />
            <div>
              <img src={notSure} alt="image" />
            </div>
          </div>
        </Flex>
      </Section>
    </RevealContainerAnimation>
  );
};

export default NotSureTour;
