import clsx from 'clsx';
import Star from '../../../../../assets/icons/Star';
import Section from '../../../Section/Section';
import styles from './ProgressBar.module.scss';

interface Props {
  activeIndex: number;
  totalCount: number;
}
const ProgressBar: React.FC<Props> = ({ activeIndex, totalCount }) => {
  const selectedIndex = activeIndex <= 0 ? 0 : activeIndex;

  return (
    <div className={styles.progressBar}>
      <Section className={styles.progress}>
        {Array.from({ length: totalCount }).map((_, index) => (
          <div key={index} className={styles.lineWrap}>
            <div
              className={clsx(
                styles.line,
                index <= selectedIndex && styles.activeLine
              )}
            ></div>
            {index === selectedIndex ? <Star /> : ''}
          </div>
        ))}
      </Section>
    </div>
  );
};

export default ProgressBar;
