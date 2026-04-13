import { useRef } from 'react';
import Flex from '../../shared/Flex/Flex';
import { H1 } from '../../shared/Text/Text';
import styles from './HeroHeading.module.scss';
import { motion, useScroll, useTransform } from 'framer-motion';

interface Props {
  heading?: string;
}
const HeroHeading: React.FC<Props> = ({ heading }) => {
  function splitStringByCapitalizedWord(str?: string) {
    const words = str?.split(/(?=[A-Z])/).map((s) => s.trim());
    return words;
  }
  const ref = useRef(null);

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start start', 'end start'], // Trigger when the element is in the middle
  });

  const firstWordOpacity = useTransform(
    scrollYProgress,
    [0, 0.01, 0.3],
    [1, 0.5, 0]
  );
  const firstWordY = useTransform(scrollYProgress, [0, 0.5], [0, -100]); // Adjust as needed

  const secondWordOpacity = useTransform(
    scrollYProgress,
    [0, 0.01, 0.3],
    [1, 0.5, 0]
  );
  const secondWordY = useTransform(scrollYProgress, [0, 0.5], [0, 100]); // Adjust as needed
  return (
    <Flex className={styles.headingContainer} ref={ref}>
     <H1 className={styles.pageHeading} fontWeight="semibold">
      
         <motion.span
          style={{ opacity: firstWordOpacity, y: firstWordY }}
          initial={{ x: -50, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ ease: 'easeOut', duration: 1 }}
        >
         {splitStringByCapitalizedWord(heading)?.[0]} 
        </motion.span>
      
        <motion.span
          style={{ opacity: secondWordOpacity, y: secondWordY }}
          initial={{ x: 50, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ ease: 'easeOut', duration: 1 }}
        >
          {splitStringByCapitalizedWord(heading)?.[1]}
        </motion.span>
      </H1>

    </Flex>
  );
};

export default HeroHeading;
