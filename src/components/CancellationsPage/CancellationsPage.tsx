import { pagefadeIn } from '../../constants/animations';
import Container from '../shared/Container/Container';
import Section from '../shared/Section/Section';
import { H1, H4, P } from '../shared/Text/Text';
import styles from './CancellationsPage.module.scss';
import { motion } from 'framer-motion';
import { cancellationContent } from './content';
const CancellationsPage = () => {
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
              Cancellation policy
            </H1>
          </Section>
        </Container>
        <Container>
          <Section>
            {cancellationContent.map((section, index) => (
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

export default CancellationsPage;
