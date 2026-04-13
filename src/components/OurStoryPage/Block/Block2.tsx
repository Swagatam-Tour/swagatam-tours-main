import clsx from 'clsx';
import { RoutesEnum } from '../../../enums/RouteEnums';
import LinkButton from '../../shared/LinkButton/LinkButton';
import { H1, H6 } from '../../shared/Text/Text';
import styles from './Block.module.scss';
import dummyImage from '../../../assets/images/about2.png';
import Star from '../../../assets/icons/Star';
import RevealContainerAnimation from '../../shared/common/AnimationConatiners/RevealContainerAnimation';
const Block2 = () => {
  return (
    <div className={clsx(styles.block, styles.block2)}>
      <div className={styles.content}>
        <RevealContainerAnimation>
          <H1 fontWeight="medium">Global reach, local precision</H1>
          <H6 fontWeight="medium">
            Our expertise of 40 years has taken us to nooks and crannies of the
            world. We bring the global standard of quality and luxury while
            keeping the local flavours of any destination.
          </H6>
          <LinkButton
            className={styles.link}
            href={RoutesEnum.CONTACT}
            variant="outlined"
          >
            Speak to our experts
          </LinkButton>
        </RevealContainerAnimation>
      </div>

      <div className={styles.image}>
        <div className={styles.wrap}>
          <div className={styles.star1}>
            <Star />
          </div>
          <div className={styles.star2}>
            <Star />
          </div>
          <div className={styles.inner}>
            <img src={dummyImage} alt="image" />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Block2;

