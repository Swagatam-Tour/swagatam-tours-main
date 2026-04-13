import { motion, useAnimation } from 'framer-motion';
import { useEffect } from 'react';
import { useInView } from 'react-intersection-observer';
import useScreenSize from '../../../../hooks/useScreenSize';

const RevealContainerAnimation = ({ children, delay = 0.2 }: any) => {
  const controls = useAnimation();
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.2 });
  const isLaptop = useScreenSize(1200);

  useEffect(() => {
    if (inView) {
      controls.start('visible');
    }
  }, [inView, controls]);

  return (
    <motion.div
      ref={ref}
      initial={'hidden'}
      animate={controls}
      variants={{
        hidden: { opacity: 0, y: isLaptop ? 50 : 80 },
        visible: {
          opacity: 1,
          y: 0,
          transition: { duration: 0.8, ease: 'easeOut', delay },
        },
      }}
    >
      {children}
    </motion.div>
  );
};

export default RevealContainerAnimation;
