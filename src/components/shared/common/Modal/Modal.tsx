import Flex from '../../Flex/Flex';
import styles from './Modal.module.scss';
import Section from '../../Section/Section';
import Close from '../../../../assets/icons/Close';
import clsx from 'clsx';
import { motion } from 'framer-motion';
import { modalsAnimation } from '../../../../constants/animations';

interface Props {
  onClose?: () => void;
  children?: React.ReactNode;
  heading?: React.ReactNode;
  className?: string;
}
const Modal: React.FC<Props> = ({ onClose, children, heading, className }) => {
  return (
    <motion.div
      initial="hidden"
      animate="visible"
      exit="exit"
      variants={modalsAnimation}
      className={clsx(styles.imagesGalleryModal, className)}
      data-lenis-prevent
    >
      <Section className={styles.topSection}>
        <Flex
          justifyContent="space-between"
          className={styles.header}
          gap="48px"
        >
          <div>{heading}</div>
          <div className={styles.icon} onClick={onClose}>
            <Close />
          </div>
        </Flex>
      </Section>
      {children}
    </motion.div>
  );
};

export default Modal;
