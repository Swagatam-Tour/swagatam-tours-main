import { motion } from 'framer-motion';

interface Props {
  children: any;
  index: any;
  inView: any;
  staggerDelay?: number;
  className?: string;
}

const StaggerAnimation: React.FC<Props> = ({
  children,
  index,
  inView,
  staggerDelay = 0.2,
  className,
}) => {
  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: (index: number) => ({
      opacity: 1,
      y: 0,
      transition: {
        delay: index * staggerDelay, // Stagger the delay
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
      className={className}
    >
      {children}
    </motion.div>
  );
};

export default StaggerAnimation;
