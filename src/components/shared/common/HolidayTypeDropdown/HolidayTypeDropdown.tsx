import clsx from 'clsx';
import styles from './HolidayTypeDropdown.module.scss';
import Item from './Item/Item';
import useQueryParams from '../../../../hooks/useQueryParams';
import { useGetHolidayTypes } from '../../../../hooks/holidayTypes/useGetHolidayTypes';
import { HolidayType } from '../../../../sanity/types/holidayType';
import { DesktopMenuVariants } from '../../../../constants/animations';
import { motion } from 'framer-motion';

interface Props {
  className?: string;
  isDropVisible?: boolean;
}
const HolidayTypeDropdown: React.FC<Props> = ({ className, isDropVisible }) => {
  const { data, isLoading } = useGetHolidayTypes();
  const params = useQueryParams();

  if (isLoading) return;

  return (
    <motion.div
      initial="hidden"
      animate={isDropVisible ? 'visible' : 'hidden'}
      exit="exit"
      variants={DesktopMenuVariants}
      className={clsx(styles.holidayDrop, className)}
    >
      {data?.map((item: HolidayType) => {
        return (
          <Item
            isActive={Object.values(params).includes(item.slug)}
            href={`/holiday-type/${item.slug}`}
            title={item.title}
            type={item.slug}
            key={item._id}
            description={item.description}
          />
        );
      })}
    </motion.div>
  );
};

export default HolidayTypeDropdown;
