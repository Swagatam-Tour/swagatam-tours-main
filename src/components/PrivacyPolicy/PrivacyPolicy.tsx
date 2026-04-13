import { pagefadeIn } from '../../constants/animations';
import Container from '../shared/Container/Container';
import Section from '../shared/Section/Section';
import { H1, H4, P } from '../shared/Text/Text';
import { privacyPolicyContent } from './content';
import styles from './PrivacyPolicy.module.scss';
import { motion } from 'framer-motion';
const PrivacyPolicy = () => {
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
              Privacy policy
            </H1>
          </Section>
        </Container>
        <Container>
          <Section>
            {privacyPolicyContent.map((section, index) => (
              <div key={`section-${index}`} className={styles.block}>
                <H4>{section.title}</H4>
                <P>{section.content}</P>
                {section.list && section.list.length > 0 && (
                  <ul>
                    {section.list.map((item, idx) => (
                      <li key={`list-${index}-${idx}`}>{item}</li>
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

export default PrivacyPolicy;
