import styles from './MobileMenu.module.scss';

import FirstLayer from './FirstLayer/FirstLayer';
import DestinationLayer from './DestinationLayer/DestinationLayer';
import { useState } from 'react';
import clsx from 'clsx';
import HolidayTypesLayer from './HolidayTypesLayer/HolidayTypesLayer';
const MobileMenu = () => {
  const [activeSlide, setActiveSlide] = useState<string>('');

  return (
    <div className={styles.mobileMenu} data-lenis-prevent>
      <FirstLayer onClick={(type) => setActiveSlide(type)} />
      <div
        data-lenis-prevent
        className={clsx(
          styles.destinationSlide,
          activeSlide === 'destinations' && styles.slideIn
        )}
      >
        <DestinationLayer onBack={() => setActiveSlide('')} />
      </div>
      <div
        data-lenis-prevent
        className={clsx(
          styles.holidaySlide,
          activeSlide === 'holidayTypes' && styles.slideIn
        )}
      >
        <HolidayTypesLayer onBack={() => setActiveSlide('')} />
      </div>
    </div>
  );
};

export default MobileMenu;
