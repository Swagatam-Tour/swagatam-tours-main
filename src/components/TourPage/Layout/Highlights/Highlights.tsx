import { Text } from '../../../shared/Text/Text';
import styles from './Highlights.module.scss';

interface Props {
  data: string[];
}
const Highlights: React.FC<Props> = ({ data }) => {
  return (
    <ul className={styles.highlights}>
      {data?.map((item, index) => {
        return (
          <Text variant="li" key={index} fontSize={18} fontWeight="regular">
            {item}
          </Text>
        );
      })}
    </ul>
  );
};

export default Highlights;
