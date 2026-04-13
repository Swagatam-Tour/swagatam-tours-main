import clsx from 'clsx';
import ChevronDown from '../../../../../assets/icons/ChevronDown';
import { toDoubleDigit } from '../../../../../utils/number';
import Flex from '../../../Flex/Flex';
import { Text } from '../../../Text/Text';
import styles from './Navigation.module.scss';
import { ColorsEnum } from '../../../../../enums/ColorsEnum';

interface Props {
  dataLength: number;
  activeIndex: number;
  onNext: () => void;
  onBack: () => void;
  activeNext?: boolean;
  setActiveNext: any;
}
const Navigation: React.FC<Props> = ({
  dataLength,
  activeIndex,
  onBack,
  onNext,
  activeNext,
  setActiveNext,
}) => {
  return (
    <Flex
      justifyContent="space-between"
      alignItems="center"
      gap="8px"
      className={styles.navigation}
    >
      <Flex
        alignItems="center"
        gap="4px"
        className={clsx(
          styles.back,
          styles.navs,
          activeIndex + 1 >= 0 && styles.visible
        )}
        onClick={onBack}
      >
        <ChevronDown />
        <Text fontSize={18} fontWeight="medium">
          Back
        </Text>
      </Flex>
      <Flex alignItems="center" gap="14px" className={styles.number}>
        <Text fontSize={18} fontWeight="semibold" color={ColorsEnum.Neutral400}>
          {`${toDoubleDigit(activeIndex + 1)}/${toDoubleDigit(dataLength + 1)}`}
        </Text>
      </Flex>
      <Flex
        alignItems="center"
        gap="4px"
        className={clsx(
          styles.next,
          styles.navs,
          activeIndex + 1 < dataLength + 1 && styles.visible,
          activeNext && styles.activeNext
        )}
        onClick={() => {
          setActiveNext(false);
          onNext();
        }}
      >
        <Text fontSize={18} fontWeight="medium">
          Next
        </Text>
        <ChevronDown />
      </Flex>
    </Flex>
  );
};

export default Navigation;
