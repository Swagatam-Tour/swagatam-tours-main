import { useInView } from 'react-intersection-observer';
import ChevronDown from '../../../../../assets/icons/ChevronDown';
import { ColorsEnum } from '../../../../../enums/ColorsEnum';
import { useGetHolidayTypes } from '../../../../../hooks/holidayTypes/useGetHolidayTypes';
import useQueryParams from '../../../../../hooks/useQueryParams';
import { HolidayType } from '../../../../../sanity/types/holidayType';
import Item from '../../../common/HolidayTypeDropdown/Item/Item';
import Flex from '../../../Flex/Flex';
import { P } from '../../../Text/Text';
import StaggerAnimation from '../../AnimationConatiners/StaggerAnimation';
import styles from './HolidayTypesLayer.module.scss';
import Loader from '../../Loader/Loader';

interface Props {
  onBack?: () => void;
}

const HolidayTypesLayer: React.FC<Props> = ({ onBack }) => {
  const { data, isLoading } = useGetHolidayTypes();
  const params = useQueryParams();
  const [ref, inView] = useInView({
    triggerOnce: false,
    threshold: 0.1,
  });

  if (isLoading) return <Loader />;

  return (
    <div className={styles.holidayLayer} ref={ref}>
      <Flex
        alignItems="center"
        gap="8px"
        className={styles.back}
        onClick={onBack}
      >
        <ChevronDown />
        <P fontWeight="regular" color={ColorsEnum.Neutral300}>
          Holiday Types
        </P>
      </Flex>
      <Flex direction="column" gap="4px" className={styles.list}>
        {data?.map((item: HolidayType, index: number) => {
          return (
            <StaggerAnimation
              inView={inView}
              index={index}
              key={item._id}
              className={styles.staggerDiv}
            >
              <Item
                isActive={Object.values(params).includes(item.slug)}
                href={`/holiday-type/${item.slug}`}
                title={item.title}
                type={item.slug}
                description={item.description}
              />
            </StaggerAnimation>
          );
        })}
      </Flex>
    </div>
  );
};

export default HolidayTypesLayer;
