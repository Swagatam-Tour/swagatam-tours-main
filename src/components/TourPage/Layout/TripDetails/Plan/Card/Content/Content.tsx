import Aircraft from '../../../../../../../assets/icons/Aircraft';
import Hotel from '../../../../../../../assets/icons/Hotel';
import Flex from '../../../../../../shared/Flex/Flex';
import { P } from '../../../../../../shared/Text/Text';
import styles from './Content.module.scss';

interface Props {
  title: string;
  list: string[];
}
const Content: React.FC<Props> = ({ title, list }) => {
  return (
    <div className={styles.content}>
      <Flex gap="16px" className={styles.head}>
        {title === 'Plan for the day' ? (
          <Hotel />
        ) : title === 'Activities' ? (
          <Aircraft />
        ) : (
          ''
        )}
        <P fontWeight="semibold">
          {title} ({list?.length})
        </P>
      </Flex>
      <ul className={styles.list}>
        {list?.map((item, index) => {
          return <li key={index}>{item}</li>;
        })}
      </ul>
    </div>
  );
};

export default Content;
