import { motion } from 'framer-motion';

interface Props {
  children: any;
  index: any;
  inView: any;
  staggerDelay?: number;
}

const StaggerCustom: React.FC<Props> = ({
  children,
  index,
  inView,
  staggerDelay = 0.2,
}) => {
  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: () => ({
      opacity: 1,
      y: 0,
      transition: {
        delay: staggerDelay,
        duration: 0.5,
        ease: 'easeOut',
      },
    }),
  };
  return (
    <motion.div
      variants={itemVariants}
      initial="hidden"
      animate={inView ? 'visible' : 'hidden'}
      custom={index}
    >
      {children}
    </motion.div>
  );
};

export default StaggerCustom;
