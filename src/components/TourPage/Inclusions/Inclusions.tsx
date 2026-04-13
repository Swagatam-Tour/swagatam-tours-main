import clsx from 'clsx';
import No from '../../../assets/icons/No';
import Yes from '../../../assets/icons/Yes';
import Flex from '../../shared/Flex/Flex';
import { Text } from '../../shared/Text/Text';
import styles from './Inclusions.module.scss';
import { Tour } from '../../../sanity/types/tour';

const Inclusions = ({ tour }: { tour: Tour }) => {
  return (
    <div className={styles.inclusion}>
      <p className={clsx(styles.bigHeading, styles.desktop)}>
        Inclusions and Exclusions
      </p>

      <Flex className={styles.wrapper}>
        {tour?.inclusions && (
          <>
            <p className={clsx(styles.bigHeading, styles.mobile)}>Inclusions</p>
            <Flex direction="column" gap="12px" className={styles.half}>
              {tour.inclusions.map((data, index) => {
                return (
                  <Flex gap="16px" className={styles.item} key={index}>
                    <Yes />
                    <Text
                      fontSize={18}
                      fontWeight="regular"
                      className={styles.text}
                    >
                      {data}
                    </Text>
                  </Flex>
                );
              })}
            </Flex>
          </>
        )}
        {tour?.exclusions && (
          <>
            <p className={clsx(styles.bigHeading, styles.mobile)}>Exclusions</p>
            <Flex direction="column" gap="12px" className={styles.half}>
              {tour.exclusions.map((data, index) => {
                return (
                  <Flex gap="16px" className={styles.item} key={index}>
                    <No />
                    <Text
                      fontSize={18}
                      fontWeight="regular"
                      className={styles.text}
                    >
                      {data}
                    </Text>
                  </Flex>
                );
              })}
            </Flex>
          </>
        )}
      </Flex>
    </div>
  );
};

export default Inclusions;
