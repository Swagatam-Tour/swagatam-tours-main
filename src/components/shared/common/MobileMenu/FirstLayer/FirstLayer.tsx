import styles from './FirstLayer.module.scss';
import Flex from '../../../Flex/Flex';
import { ColorsEnum } from '../../../../../enums/ColorsEnum';
import ChevronDown from '../../../../../assets/icons/ChevronDown';
import { Link, useLocation } from 'react-router-dom';
import { Text } from '../../../Text/Text';
import { RoutesEnum } from '../../../../../enums/RouteEnums';
import clsx from 'clsx';
import Button from '../../../Button/Button';
import { setIsCraftTripVisible } from '../../../../../store/slices/craftTripSlice';
import { useDispatch } from 'react-redux';
import StaggerAnimation from '../../AnimationConatiners/StaggerAnimation';
import { useInView } from 'react-intersection-observer';
import RevealOpacityAnimation from '../../AnimationConatiners/RevealOpacityAnimation';

interface Props {
  onClick: (type: string) => void;
}
const FirstLayer: React.FC<Props> = ({ onClick }) => {
  const location = useLocation();
  const dispatch = useDispatch();

  const data = [
    {
      name: 'Destinations',
      label: 'destinations',
    },
    {
      name: 'Holiday Types',
      label: 'holidayTypes',
    },
    {
      name: 'Our Story',
      label: '',
      link: RoutesEnum.OURSTORY,
    },
  ];

  const [ref, inView] = useInView({
    triggerOnce: false,
    threshold: 0.1,
  });

  return (
    <div className={styles.firstLayer} ref={ref}>
      <div className={styles.one}>
        {data.map((item, index) => {
          if (index === 2) {
            return (
              <StaggerAnimation inView={inView} index={index} key={index}>
                {' '}
                <Link
                  to={RoutesEnum.OURSTORY}
                  className={
                    location.pathname === item.link ? styles.activeRoute : ''
                  }
                >
                  <Flex
                    justifyContent="space-between"
                    alignItems="center"
                    className={clsx(styles.item, styles.link)}
                  >
                    <Text
                      color={ColorsEnum.Neutral900}
                      fontSize={18}
                      fontWeight="semibold"
                    >
                      {item.name}
                    </Text>
                  </Flex>
                </Link>
              </StaggerAnimation>
            );
          }
          return (
            <StaggerAnimation inView={inView} index={index} key={index}>
              <Flex
                justifyContent="space-between"
                alignItems="center"
                className={styles.item}
                onClick={() => onClick(item.label)}
              >
                <Text
                  color={ColorsEnum.Neutral900}
                  fontSize={18}
                  fontWeight="semibold"
                >
                  {item.name}
                </Text>
                <ChevronDown />
              </Flex>
            </StaggerAnimation>
          );
        })}
      </div>
      <RevealOpacityAnimation triggerOnce={false}>
        <Flex className={styles.two} direction="column" gap="24px">
          <Button
            variant="outlined-black"
            onClick={() => dispatch(setIsCraftTripVisible(true))}
          >
            Craft a Trip
          </Button>
          <Link to={RoutesEnum.CONTACT}>
            <Button>Contact Us</Button>
          </Link>
        </Flex>
      </RevealOpacityAnimation>
    </div>
  );
};

export default FirstLayer;
