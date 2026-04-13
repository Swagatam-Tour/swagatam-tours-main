import { useState } from 'react';
import styles from './Plan.module.scss';
import Card from './Card/Card';
import { Itinerary } from '../../../../../sanity/types/tour';

interface Props {
  itineary: Itinerary[] | undefined;
  isTemplate?: boolean;
}
const Plan: React.FC<Props> = ({ itineary, isTemplate = false }) => {
  const [openSections, setOpenSections] = useState<number[]>([0]);

  const accordionItems = itineary?.map((day) => {
    return {
      title: day.description,
      hotel: day.stayDetail,
      activities: day.activityDetail,
    };
  });
  const toggleSection = (index: number) => {
    setOpenSections((prev: number[]) =>
      prev.includes(index)
        ? prev.filter((i: number) => i !== index)
        : [...prev, index]
    );
  };

  return (
    <div className={styles.plan}>
      {accordionItems?.map((item, index) => {
        return (
          <Card
            isOpen={isTemplate ? true : openSections.includes(index)}
            key={index}
            toggleItem={() => toggleSection(index)}
            title={item.title}
            hotel={item.hotel}
            activities={item.activities}
          />
        );
      })}
    </div>
  );
};

export default Plan;
