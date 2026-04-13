import { motion } from 'framer-motion';
import { springPop } from '../../../../constants/animations';

const SpringRevealAnimation = ({ children }: any) => {
  return (
    <motion.div initial={'hidden'} animate={'visible'} variants={springPop}>
      {children}
    </motion.div>
  );
};

export default SpringRevealAnimation;
