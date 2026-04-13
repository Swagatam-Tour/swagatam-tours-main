import Flex from '../../Flex/Flex';
import MenuItem from './MenuItem/MenuItem';
import HolidayTypeDropdown from '../../common/HolidayTypeDropdown/HolidayTypeDropdown';
import styles from './Menu.module.scss';
import DestinationDropdown from '../../common/DestinationDropdown/DestinationDropdown';
import { useLocation } from 'react-router-dom';
import { useEffect, useState } from 'react';
import clsx from 'clsx';

const Menu = () => {
  const location = useLocation();
  const [destinationDropdownVisible, setDestinationDropdownVisible] =
    useState(false);
  const [holidayDropdownVisible, setHolidayDropdownVisible] = useState(false);

  useEffect(() => {
    setDestinationDropdownVisible(false);
    setHolidayDropdownVisible(false);
  }, [location]);

  const handleDestinationMouseEnter = () => {
    setDestinationDropdownVisible(true);
  };
  const handleDestinationMouseLeave = () => {
    setDestinationDropdownVisible(false);
  };

  const handleHolidayMouseEnter = () => {
    setHolidayDropdownVisible(true);
  };
  const handleHolidayMouseLeave = () => {
    setHolidayDropdownVisible(false);
  };

  return (
    <>
      <Flex alignItems="center" gap="40px" className={styles.wrap}>
        <div
          className={styles.destination}
          onMouseEnter={handleDestinationMouseEnter}
          onMouseLeave={handleDestinationMouseLeave}
        >
          <MenuItem
            isHover={destinationDropdownVisible}
            name={'Destinations'}
          />

          <DestinationDropdown
            isDropVisible={destinationDropdownVisible}
            className={clsx(
              styles.destinationDrop,
              destinationDropdownVisible && styles.visible
            )}
          />
        </div>
        <div
          className={styles.holiday}
          onMouseEnter={handleHolidayMouseEnter}
          onMouseLeave={handleHolidayMouseLeave}
        >
          <MenuItem isHover={holidayDropdownVisible} name={'Holiday Types'} />

          <HolidayTypeDropdown
            isDropVisible={holidayDropdownVisible}
            className={clsx(
              styles.holidayDrop,
              holidayDropdownVisible && styles.visible
            )}
          />
        </div>
      </Flex>
    </>
  );
};

export default Menu;
