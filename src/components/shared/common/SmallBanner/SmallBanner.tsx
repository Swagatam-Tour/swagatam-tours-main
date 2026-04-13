import styles from './SmallBanner.module.scss';
import singlestar from '../../../../assets/images/singlewhitestar-line.png';
import doubleStar from '../../../../assets/images/whitestar-line.png';

import { Link } from 'react-router-dom';
import { ColorsEnum } from '../../../../enums/ColorsEnum';
import Button from '../../Button/Button';
import { RoutesEnum } from '../../../../enums/RouteEnums';
import Flex from '../../Flex/Flex';
import { H4 } from '../../Text/Text';
import { useDispatch } from 'react-redux';
import { setIsCraftTripVisible } from '../../../../store/slices/craftTripSlice';
import RevealOpacityAnimation from '../AnimationConatiners/RevealOpacityAnimation';

const SmallBanner = () => {
  const dispatch = useDispatch();
  return (
    <Flex className={styles.smallBanner} justifyContent="space-between">
      <Flex alignItems="center" gap="18px" className={styles.firstWrap}>
        <img src={singlestar} alt="image" className={styles.singleLine} />
        <img src={doubleStar} alt="image" className={styles.doubleLine} />
        <RevealOpacityAnimation>
          <H4 fontWeight="medium" color={ColorsEnum.Offwhite}>
            Let’s plan your dream vacation
          </H4>
        </RevealOpacityAnimation>
      </Flex>
      <Flex
        justifyContent="flex-end"
        alignItems="center"
        gap="24px"
        className={styles.buttons}
      >
        <Button
          variant="outlined-white"
          onClick={() => dispatch(setIsCraftTripVisible(true))}
        >
          Craft a Trip
        </Button>
        <Link to={RoutesEnum.CONTACT}>
          <Button variant="solid-white">Speak to our experts</Button>
        </Link>
      </Flex>
    </Flex>
  );
};

export default SmallBanner;
