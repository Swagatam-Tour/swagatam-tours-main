import { useState } from 'react';
import SectionHeading from '../../shared/common/SectionHeading/SectionHeading';
import Section from '../../shared/Section/Section';
import styles from './Faq.module.scss';
import FaqCard from './FaqCard/FaqCard';
import { faqsData } from './data';
import StaggerAnimation from '../../shared/common/AnimationConatiners/StaggerAnimation';
import { useInView } from 'react-intersection-observer';

const Faq = () => {
  const [openSections, setOpenSections] = useState<number[]>([0]);
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  const toggleSection = (index: number) => {
    setOpenSections((prev: number[]) =>
      prev.includes(index)
        ? prev.filter((i: number) => i !== index)
        : [...prev, index]
    );
  };
  return (
    <div className={styles.faqWrapper}>
      <SectionHeading className={styles.heading}>
        Frequently;Asked Questions
      </SectionHeading>
      <Section className={styles.list} ref={ref}>
        {faqsData.map((item, index) => {
          return (
            <StaggerAnimation index={index} inView={inView} key={index}>
              <FaqCard
                isOpen={openSections.includes(index)}
                key={index}
                toggleItem={() => toggleSection(index)}
                question={item.question}
                answer={item.answer}
              />
            </StaggerAnimation>
          );
        })}
      </Section>
    </div>
  );
};

export default Faq;
