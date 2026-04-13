import { H1, H6 } from '../../shared/Text/Text';
import styles from './Block.module.scss';
import dummyImage from '../../../assets/images/about.png';
import clsx from 'clsx';
import Star from '../../../assets/icons/Star';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { springPop } from '../../../constants/animations';

const Block1 = () => {
  const { ref, inView } = useInView({
    triggerOnce: true,
    threshold: 0.2,
  });
  const { ref: star2Ref, inView: star2View } = useInView({
    triggerOnce: true,
    threshold: 0,
  });
  return (
    <div className={clsx(styles.block, styles.block1)}>
      <div className={styles.content}>
        <H1 fontWeight="medium">Curating memorable journeys. Since 1986.</H1>
        <H6 fontWeight="medium">
          Swagatam has been founded on the principles of excellence, and
          personalisation, and is driven by a deep passion for travel. The range
          of our experiences can be observed across luxurious trips, cultural
          tours, adventurous expeditions or corporate off-sites and events.
        </H6>
      </div>
      <div className={styles.image}>
        <div className={styles.wrap}>
          <motion.div
            ref={ref}
            initial={'hidden'}
            animate={inView ? 'visible' : {}}
            variants={springPop}
            className={styles.star1}
          >
            <Star />
          </motion.div>
          <motion.div
            ref={star2Ref}
            initial={'hidden'}
            animate={star2View ? 'visible' : {}}
            variants={springPop}
            className={styles.star2}
          >
            <Star />
          </motion.div>
          <div className={styles.inner}>
            <img src={dummyImage} alt="image" />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Block1;
