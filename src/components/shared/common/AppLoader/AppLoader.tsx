import Flex from '../../Flex/Flex';
import styles from './AppLoader.module.scss';
import Logo from '../../../../assets/icons/Logo';
import { motion } from 'framer-motion';

interface Props {
  title?: string;
}
const AppLoader: React.FC<Props> = () => {
  return (
    <motion.div
      key="loader"
      initial={{ opacity: 1 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, transition: { type: 'easeOut', duration: 0.3 } }}
    >
      <Flex
        direction="column"
        justifyContent="center"
        alignItems="center"
        className={styles.loaderWrap}
      >
        <div className={styles.logo}>
          <Logo />
        </div>
        <div className={styles.box}>
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200">
            <rect
              fill="#FF5521"
              stroke="#FF5521"
              strokeWidth="15"
              width="30"
              height="30"
              x="25"
              y="85"
            >
              <animate
                attributeName="opacity"
                calcMode="spline"
                dur="2"
                values="1;0;1;"
                keySplines=".5 0 .5 1;.5 0 .5 1"
                repeatCount="indefinite"
                begin="-.4"
              ></animate>
            </rect>
            <rect
              fill="#FF5521"
              stroke="#FF5521"
              strokeWidth="15"
              width="30"
              height="30"
              x="85"
              y="85"
            >
              <animate
                attributeName="opacity"
                calcMode="spline"
                dur="2"
                values="1;0;1;"
                keySplines=".5 0 .5 1;.5 0 .5 1"
                repeatCount="indefinite"
                begin="-.2"
              ></animate>
            </rect>
            <rect
              fill="#FF5521"
              stroke="#FF5521"
              strokeWidth="15"
              width="30"
              height="30"
              x="145"
              y="85"
            >
              <animate
                attributeName="opacity"
                calcMode="spline"
                dur="2"
                values="1;0;1;"
                keySplines=".5 0 .5 1;.5 0 .5 1"
                repeatCount="indefinite"
                begin="0"
              ></animate>
            </rect>
          </svg>
        </div>
      </Flex>
    </motion.div>
  );
};

export default AppLoader;
