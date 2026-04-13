import styles from './BigCard.module.scss';
import { Link } from 'react-router-dom';
import { H4, H6, P } from '../../../Text/Text';
import Flex from '../../../Flex/Flex';
import ArrowRight from '../../../../../assets/icons/OrangeArrow';
import clsx from 'clsx';

interface Props {
  href?: string;
  image: string;
  title: string;
  tag?: string;
  subTtitle?: string;
  hasArrow?: boolean;
  isDarkBg?: boolean;
}

const BigCard: React.FC<Props> = ({
  image,
  href,
  title,
  tag,
  subTtitle,
  hasArrow = true,
  isDarkBg = false,
}) => {
  return (
    <>
      {href ? (
        <Link to={href ? href : ''}>
          <div className={clsx(styles.card, styles.linkCard)}>
            <div className={styles.imageWrap}>
              <img className={styles.image} alt="image" src={image} />
              {tag && (
                <div className={styles.tag}>
                  <P>{tag}</P>
                </div>
              )}
            </div>
            <Flex
              justifyContent="space-between"
              alignItems="center"
              className={clsx(styles.content, isDarkBg && styles.darkBg)}
            >
              <div>
                <H4 fontWeight="semibold">{title}</H4>
                {subTtitle && <H6>{subTtitle}</H6>}
              </div>
              {hasArrow && (
                <div className={styles.image}>
                  <ArrowRight />
                </div>
              )}
            </Flex>
          </div>
        </Link>
      ) : (
        <div>
          <div className={styles.card}>
            <div className={styles.imageWrap}>
              <img className={styles.image} alt="image" src={image} />
              {tag && (
                <div className={styles.tag}>
                  <P>{tag}</P>
                </div>
              )}
            </div>
            <Flex
              justifyContent="space-between"
              alignItems="center"
              className={clsx(styles.content, isDarkBg && styles.darkBg)}
            >
              <div>
                <H4 fontWeight="semibold">{title}</H4>
                {subTtitle && <H6>{subTtitle}</H6>}
              </div>
              {hasArrow && (
                <div className={styles.image}>
                  <ArrowRight />
                </div>
              )}
            </Flex>
          </div>
        </div>
      )}
    </>
  );
};

export default BigCard;
