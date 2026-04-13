import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { mainHeading } from '../../../../constants/animations';

const RevealHeadingAnimation = ({
  children,
  threshold = 0.2,
  triggerOnce = true,
}: any) => {
  const { ref, inView } = useInView({
    triggerOnce: triggerOnce,
    threshold: threshold,
  });

  return (
    <motion.h1
      ref={ref}
      initial={'hidden'}
      animate={inView ? 'visible' : {}}
      variants={mainHeading}
    >
      {children}
    </motion.h1>
  );
};

export default RevealHeadingAnimation;
