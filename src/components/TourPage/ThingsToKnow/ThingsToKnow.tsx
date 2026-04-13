import { Tour } from '../../../sanity/types/tour';
import styles from './ThingsToKnow.module.scss';

const ThingsToKnow = ({ tour }: { tour: Tour }) => {
  if (!Array.isArray(tour?.thingsToKnow) || tour?.thingsToKnow.length === 0) {
    return null;
  }

  return (
    <div className={styles.things}>
      <p className={styles.bigHeading}>Things to know before your visit</p>
      <ul className={styles.list}>
        {tour?.thingsToKnow.map((list: string, index: number) => {
          return <li key={index}>{list}</li>;
        })}
      </ul>
    </div>
  );
};
export default ThingsToKnow;
