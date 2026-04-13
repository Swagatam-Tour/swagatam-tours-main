import Flex from '../shared/Flex/Flex';
import Section from '../shared/Section/Section';
import styles from './ContactUs.module.scss';
import Form from '../shared/common/Form/Form';
import LeftContent from './LeftContent/LeftContent';
import Container from '../shared/Container/Container';
import Faq from './Faq/Faq';
import { pagefadeIn } from '../../constants/animations';
import { motion } from 'framer-motion';

const ContactUs = () => {
  return (
    <motion.div
      initial={'hidden'}
      animate={'visible'}
      variants={pagefadeIn}
      className={styles.contact}
    >
      <Section>
        <div className={styles.wrapper}>
          <Flex className={styles.form} gap="64px">
            <LeftContent />
            <Form isContactForm />
          </Flex>
        </div>
      </Section>

      <Container>
        <Faq />
      </Container>
    </motion.div>
  );
};

export default ContactUs;
