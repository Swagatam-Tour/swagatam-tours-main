import { useEffect, useRef, useState } from 'react';
import { DateRange } from 'react-date-range';
import 'react-date-range/dist/styles.css';
import 'react-date-range/dist/theme/default.css';
import InputV2 from '../Inputs/InputV2';
import styles from './DateRangePicker.module.scss';
import { formatDateRange } from '../../../utils/date';
import Calendar from '../../../assets/icons/Calendar';

interface Props {
  handleDateChange: (data: any) => void;
}
const DateRangePicker: React.FC<Props> = ({ handleDateChange }) => {
  const [selectionRange, setSelectionRange] = useState({
    startDate: undefined,
    endDate: undefined,
    key: 'selection',
  });

  const [isOpen, setIsOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const handleSelect = (ranges: any) => {
    const newSelection = ranges.selection;
    setSelectionRange(newSelection);

    handleDateChange(
      formatDateRange([newSelection.startDate, newSelection.endDate])
    );
  };

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(event.target as Node)
      ) {
        setIsOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  return (
    <div ref={containerRef} className={styles.datePickerwrapper}>
      <div className={styles.wrapper}>
        <InputV2
          placeholder="Travel Dates"
          name="travelDates"
          value={
            selectionRange.startDate && selectionRange.endDate
              ? `${formatDateRange([
                  selectionRange.startDate,
                  selectionRange.endDate,
                ])}`
              : ''
          }
          readOnly
          onFocus={() => {
            setIsOpen(true);
          }}
        />
        <div className={styles.calendarIcon}>
          <Calendar />
        </div>
      </div>

      {isOpen && (
        <DateRange
          className={styles.calendar}
          ranges={[selectionRange]}
          onChange={handleSelect}
          moveRangeOnFirstSelection={false}
          minDate={new Date()}
        />
      )}
    </div>
  );
};

export default DateRangePicker;
