import { useState } from 'react';
import Section from '../../shared/Section/Section';
import styles from './Policies.module.scss';
import Card from './Card/Card';

const Policies = () => {
  const [openSections, setOpenSections] = useState<number[]>([0]);
  const accordionItems = [
    {
      title: 'Confirmation Policy',
      content: [
        'Upon successful booking, customers will receive a confirmation receipt via email within 24 hours.',
        'Until a confirmation is sent, the itineraries can be modified.',
        'Within 48 hours of the confirmation email, if the desired dates change or move around, a new itinerary can be planned and sent to the customer.',
      ],
    },
    {
      title: 'Cancellation & Refund Policy',
      content: [
        'Cancellations can be made within 48 hours of receiving the confirmation email. This is eligible for a full refund.',
        'After 48 hours of the confirmation, any cancellation up to 1 week before the travel will be made at a 70% refund.',
        'No refund shall be made for a cancellation made 1 week before the travel dates. Exceptions are made at the discretion of our experts.',
      ],
    },
    {
      title: 'Payment Term Policy',
      content: [
        'Payments can be made in multiple installments if need be.',
        'Payment term 1: In 2 halves - Half at the time of booking, and the remaining a week before the trip commences.',
        'Payment term 2: In 3 parts - One part at the time of booking, second part a week before the trip, and third part a day before the trip commences.',
      ],
    },
  ];

  const toggleSection = (index: number) => {
    setOpenSections((prev: number[]) =>
      prev.includes(index)
        ? prev.filter((i: number) => i !== index)
        : [...prev, index]
    );
  };
  return (
    <div className={styles.faqWrapper}>
      <Section className={styles.list}>
        {accordionItems.map((item, index) => {
          return (
            <Card
              isOpen={openSections.includes(index)}
              key={index}
              toggleItem={() => toggleSection(index)}
              question={item.title}
              answer={item.content}
            />
          );
        })}
      </Section>
    </div>
  );
};

export default Policies;
