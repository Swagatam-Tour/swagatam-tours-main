import clsx from 'clsx';
import { H5 } from '../../../shared/Text/Text';
import styles from './Card.module.scss';
import ChevronDown from '../../../../assets/icons/ChevronDown';

interface Props {
  toggleItem: () => void;
  question: string;
  answer: string[];
  isOpen: boolean;
}
const FaqCard: React.FC<Props> = ({ toggleItem, question, answer, isOpen }) => {
  return (
    <div className={styles.accordionItem} onClick={toggleItem}>
      <div className={styles.accordionHeader}>
        <H5 fontWeight="semibold">{question}</H5>
        <div className={clsx(isOpen && styles.icon)}>
          <ChevronDown />
        </div>
      </div>

      <ul className={clsx(styles.accordionContent, isOpen && styles.open)}>
        {answer.map((_, index) => {
          return <li key={index}>{answer[index]}</li>;
        })}
      </ul>
    </div>
  );
};

export default FaqCard;
