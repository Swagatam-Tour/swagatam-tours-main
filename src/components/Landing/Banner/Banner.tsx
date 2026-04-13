import styles from './Banner.module.scss';
import disc from '../../../assets/images/disc.svg';
import { easeOut, motion, useScroll, useTransform } from 'framer-motion';
import { springPop } from '../../../constants/animations';
import { getFileUrl } from '../../../sanity/helper';
import { useRef } from 'react';

interface Props {
  bannerUrl: any;
}
const Banner: React.FC<Props> = ({ bannerUrl }) => {
  const ref = useRef(null);

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start center', 'end start'],
  });

  const scale = useTransform(scrollYProgress, [0, 0.3, 1], [0.7, 1, 1], {
    ease: easeOut,
  });
  const rotate = useTransform(scrollYProgress, [0, 1], [0, 360]);
  return (
    <motion.div ref={ref} style={{ scale }} className={styles.banner}>
      <motion.img
        style={{ rotate }}
        initial="hidden"
        animate="visible"
        variants={springPop}
        src={disc}
        alt="disc"
        className={styles.disc}
      />
      <div className={styles.image}>
        <video
          width="100%"
          height="522"
          playsInline
          muted
          autoPlay
          loop
          preload="metadata"
        >
          <source src={bannerUrl && getFileUrl(bannerUrl)} type="video/mp4" />
        </video>
      </div>
    </motion.div>
  );
};

export default Banner;
