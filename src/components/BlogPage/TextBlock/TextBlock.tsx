import clsx from 'clsx';
import { H3, H6 } from '../../shared/Text/Text';
import styles from './TextBlock.module.scss';

interface Props {
  data: { subHeading?: string; description: string[] };
  className?: string;
  spacing?: boolean;
}
const TextBlock: React.FC<Props> = ({ data, className, spacing = true }) => {
  return (
    <div
      className={clsx(styles.textBlock, className, spacing && styles.spacing)}
    >
      {data.subHeading && <H3 fontWeight="semibold">{data.subHeading}</H3>}
      {data.description.map((desc, index) => (
        <div key={index}>
          <H6 fontWeight="regular">{desc}</H6>
          <br />
        </div>
      ))}
    </div>
  );
};

export default TextBlock;
