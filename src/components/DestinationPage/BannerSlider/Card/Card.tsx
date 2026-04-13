import styles from './Card.module.scss';
import { Link } from 'react-router-dom';
import { H3, P } from '../../../shared/Text/Text';
import Flex from '../../../shared/Flex/Flex';
import Button from '../../../shared/Button/Button';
import { useEffect, useRef, useState } from 'react';

interface Props {
  image: string;
  title: string;
  subTitle?: string;
  href?: string;
}
const Card: React.FC<Props> = ({ image, title, subTitle, href }) => {
  const contentRef = useRef<HTMLDivElement | null>(null);
  const [contentHeight, setContentHeight] = useState<number | null>(null);

  useEffect(() => {
    if (contentRef.current) {
      setContentHeight(contentRef.current.clientHeight);
    }
  }, []);
  return (
    <div className={styles.mainWrap}>
      <div className={styles.card}>
        <div className={styles.innerWrapper}>
          <div className={styles.imageWrap}>
            <img className={styles.image} alt="image" src={image} />
          </div>
        </div>
      </div>
      <Flex
        ref={contentRef}
        className={styles.contentStrip}
        justifyContent="space-between"
        alignItems="center"
        gap="18px"
        styles={{
          bottom: `calc(0% - ${contentHeight ? contentHeight / 2 : 0}px)`,
        }}
      >
        <div className={styles.content}>
          <H3>{title}</H3>
          <P>{subTitle}</P>
        </div>
        <Link to={href ? href : ''}>
          <Button className={styles.button} variant="solid-white">
            View details
          </Button>
        </Link>
      </Flex>
    </div>
  );
};

export default Card;
