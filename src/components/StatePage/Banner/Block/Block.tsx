import { ColorsEnum } from '../../../../enums/ColorsEnum';
import Flex from '../../../shared/Flex/Flex';
import { H6, P } from '../../../shared/Text/Text';
import styles from './Block.module.scss';

const Block = ({ title, value }: { title: string; value: string }) => {
  return (
    <Flex gap="10px" className={styles.block}>
      <div className={styles.bullet}></div>
      <div>
        <P color={ColorsEnum.Neutral400}>{title}</P>
        <H6 color={ColorsEnum.Neutral900}>{value}</H6>
      </div>
    </Flex>
  );
};

export default Block;
