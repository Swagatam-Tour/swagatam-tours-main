import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';

const RevealOpacityAnimation = ({
  children,
  delay = 0.3,
  threshold = 0.2,
  triggerOnce = true,
}: any) => {
  const { ref, inView } = useInView({
    triggerOnce: triggerOnce,
    threshold: threshold,
  });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{
        duration: 1,
        delay,
        ease: [0.25, 0.8, 0.25, 1],
      }}
    >
      {children}
    </motion.div>
  );
};

export default RevealOpacityAnimation;
