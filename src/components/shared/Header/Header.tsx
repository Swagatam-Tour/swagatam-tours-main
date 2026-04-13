import { Link, useLocation } from 'react-router-dom';
import Flex from '../Flex/Flex';
import styles from './Header.module.scss';
import { P, Text } from '../Text/Text';
import { ColorsEnum } from '../../../enums/ColorsEnum';
import logo from '../../../assets/images/logo.svg';
import { RoutesEnum } from '../../../enums/RouteEnums';
import Button from '../Button/Button';
import { useEffect, useState } from 'react';
import clsx from 'clsx';
import Menu from '../common/Menu/Menu';
import MobileMenu from '../common/MobileMenu/MobileMenu';
import { useDispatch } from 'react-redux';
import { setIsCraftTripVisible } from '../../../store/slices/craftTripSlice';
import useScreenSize from '../../../hooks/useScreenSize';
import { motion } from 'framer-motion';

const Header = () => {
  const [hamActive, setHamActive] = useState<boolean>(false);
  const location = useLocation();
  const [lastScrollY, setLastScrollY] = useState(0);
  const dispatch = useDispatch();
  const isTablet = useScreenSize(1024);

  useEffect(() => {
    if (hamActive) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [hamActive]);

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      setLastScrollY(currentScrollY);
    };
    window.addEventListener('scroll', handleScroll);
    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, [lastScrollY]);

  useEffect(() => {
    setHamActive(false);
  }, [location]);

  return (
    <nav className={clsx(styles.navBar, lastScrollY > 0 ? styles.shadow : '')}>
      <div className={styles.section}>
        <div className={styles.headerWrap}>
          <Flex alignItems="center" gap="40px" className={styles.hide}>
            <Menu />
            <Link
              to={RoutesEnum.OURSTORY}
              className={clsx(
                location.pathname === RoutesEnum.OURSTORY
                  ? styles.activeRoute
                  : '',
                styles.headerAnchor
              )}
            >
              <P
                color={ColorsEnum.Black80}
                fontWeight="medium"
                className={styles.para}
              >
                Our Story
              </P>
            </Link>
          </Flex>
          <Flex
            justifyContent="center"
            alignItems="cenetr"
            className={styles.logoWrap}
          >
            <Link to={RoutesEnum.HOME} className={clsx(styles.logo)}>
              <motion.img
                initial={{ scale: 1 }}
                animate={
                  !isTablet
                    ? {
                        scale: lastScrollY > 0 ? 1.5 : 1,
                      }
                    : undefined
                }
                transition={{ ease: 'easeOut', duration: 0.5 }}
                src={logo}
                alt="logo"
              />
              <motion.div
                initial={{ width: 'auto', overflow: 'hidden', opacity: 1 }}
                animate={
                  !isTablet
                    ? {
                        width: lastScrollY > 0 ? 0 : 'auto',
                        opacity: lastScrollY > 0 ? 0 : 1,
                      }
                    : undefined
                }
                transition={{ ease: 'easeOut', duration: 0.5 }}
              >
                <Text
                  fontSize={26}
                  fontWeight="semibold"
                  color={ColorsEnum.Neutral900}
                  className={clsx(styles.logoText)}
                >
                  Swagatam Tours
                </Text>
              </motion.div>
            </Link>
          </Flex>
          <Flex
            justifyContent="flex-end"
            alignItems="center"
            gap="24px"
            className={styles.hide}
          >
            <Button
              variant="outlined-black"
              onClick={() => dispatch(setIsCraftTripVisible(true))}
            >
              Craft a Trip
            </Button>
            <Link to={RoutesEnum.CONTACT}>
              <Button>Contact Us</Button>
            </Link>
             <Link to={RoutesEnum.PAYMENT} target="_blank" rel="noopener noreferrer">
              <Button>Payment</Button>
            </Link>
          </Flex>
          <div className={styles.mobileMenu}>
            <HamBurger
              onClick={() => {
                setHamActive((prev) => !prev);
              }}
              isActive={hamActive}
            />
            <div className={clsx(styles.slide, hamActive && styles.slideIt)}>
              <MobileMenu />
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Header;

interface HamProps {
  onClick: () => void;
  isActive: boolean;
}
const HamBurger: React.FC<HamProps> = ({ onClick, isActive }) => {
  return (
    <button
      className={clsx(styles.menuToggle, isActive && styles.active)}
      onClick={onClick}
    >
      <div className={styles.menuBar} data-position="top"></div>
      <div className={styles.menuBar} data-position="bottom"></div>
    </button>
  );
};
