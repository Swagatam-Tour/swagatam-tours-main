import { useInView } from 'react-intersection-observer';
import Star from '../../../../assets/icons/Star';
import { ColorsEnum } from '../../../../enums/ColorsEnum';
import { HomeStatistics } from '../../../../sanity/types/home';
import Flex from '../../Flex/Flex';
import { H5, Text } from '../../Text/Text';
import RevealContainerAnimation from '../AnimationConatiners/RevealContainerAnimation';
import styles from './Metrics.module.scss';
import { motion } from 'framer-motion';
import { springPop } from '../../../../constants/animations';
import React from 'react';

interface Props {
  metrics: HomeStatistics | undefined;
}
const Metrics: React.FC<Props> = ({ metrics }) => {
  const { ref, inView } = useInView({
    triggerOnce: true,
    threshold: 0.2,
  });
  return (
    <RevealContainerAnimation>
      <Flex className={styles.metrics} justifyContent="space-around">
        <Flex
          flexDirection="column"
          justifyContent="center"
          alignItems="center"
        >
          <Flex alignItems="center">
            <Text
              className={styles.text}
              fontWeight="semibold"
              color={ColorsEnum.Primary}
              fontSize={64}
            >
              {metrics?.serviceYears}
            </Text>
            <Text color={ColorsEnum.Primary} fontSize={40}>
              +
            </Text>
          </Flex>
          <H5 fontWeight="medium">Years crafting explorations</H5>
        </Flex>
        <Flex
          flexDirection="column"
          justifyContent="center"
          alignItems="center"
        >
          <Flex alignItems="center">
            <Text
              className={styles.text}
              fontWeight="semibold"
              color={ColorsEnum.Primary}
              fontSize={64}
            >
              {metrics?.tripsArranged}k
            </Text>
            <Text color={ColorsEnum.Primary} fontSize={40}>
              +
            </Text>
          </Flex>
          <H5 fontWeight="medium">Trips enjoyed</H5>
        </Flex>
        <Flex
          flexDirection="column"
          justifyContent="center"
          alignItems="center"
        >
          <Flex alignItems="center">
            <Text
              className={styles.text}
              fontWeight="semibold"
              color={ColorsEnum.Primary}
              fontSize={64}
            >
              {metrics?.countriesServed}
            </Text>
            <Text color={ColorsEnum.Primary} fontSize={40}>
              +
            </Text>
          </Flex>
          <H5 fontWeight="medium">Countries covered</H5>
        </Flex>
        <Flex
          flexDirection="column"
          justifyContent="center"
          alignItems="center"
        >
          <Flex alignItems="center">
            <Text
              className={styles.text}
              fontWeight="semibold"
              color={ColorsEnum.Primary}
              fontSize={64}
            >
              {metrics?.happyTravellers}k
            </Text>
            <Text color={ColorsEnum.Primary} fontSize={40}>
              +
            </Text>
          </Flex>
          <H5 fontWeight="medium">Happy travellers</H5>
        </Flex>
        <motion.div
          ref={ref}
          initial={'hidden'}
          animate={inView ? 'visible' : {}}
          variants={springPop}
          className={styles.starDiv}
        >
          <Star className={styles.star} />
        </motion.div>
      </Flex>
    </RevealContainerAnimation>
  );
};

export default Metrics;
