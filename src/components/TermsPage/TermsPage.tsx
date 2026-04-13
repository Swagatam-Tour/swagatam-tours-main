import { pagefadeIn } from '../../constants/animations';
import Container from '../shared/Container/Container';
import Section from '../shared/Section/Section';
import { H1, H4, P } from '../shared/Text/Text';
import { termsContent } from './content';
import styles from './TermsPage.module.scss';
import { motion } from 'framer-motion';
const TermsPage = () => {
  return (
    <div style={{ overflow: 'hidden', position: 'relative' }}>
      <motion.div
        initial={'hidden'}
        animate={'visible'}
        variants={pagefadeIn}
        className={styles.tourPage}
      >
        <Container className={styles.container}>
          <Section>
            <H1 className={styles.pageHeading} fontWeight="semibold">
              Terms & Conditions
            </H1>
          </Section>
        </Container>
        <Container>
          <Section>
            {termsContent.map((section, index) => (
              <div key={index} className={styles.block}>
                <H4>{section.title}</H4>
                <P>{section.content}</P>
                {section.list && (
                  <ul>
                    {section.list.map((item, idx) => (
                      <li key={idx}>{item}</li>
                    ))}
                  </ul>
                )}
              </div>
            ))}
          </Section>
        </Container>
      </motion.div>
    </div>
  );
};

export default TermsPage;
