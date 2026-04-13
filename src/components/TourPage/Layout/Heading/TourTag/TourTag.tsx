import styles from './TourTag.module.scss';

interface Props {
  title: string;
}
const TourTag: React.FC<Props> = ({ title }) => {
  return <div className={styles.text}>{title}</div>;
};

export default TourTag;
