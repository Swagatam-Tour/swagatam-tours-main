import { motion, useScroll, useTransform } from 'framer-motion';

const RotateOnScrollAnimation = ({ children }: any) => {
  // Track scroll position
  const { scrollYProgress } = useScroll();

  // Map scroll progress to rotation angle
  const rotate = useTransform(scrollYProgress, [0, 1], [0, 360]);

  return (
    <motion.div
      style={{
        rotate,
        willChange: 'transform',
      }}
    >
      {children}
    </motion.div>
  );
};

export default RotateOnScrollAnimation;
