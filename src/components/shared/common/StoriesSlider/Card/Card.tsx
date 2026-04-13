import { H5, Text } from '../../../Text/Text';
import styles from './Card.module.scss';
import Flex from '../../../Flex/Flex';
import Commas from '../../../../../assets/icons/Commas';
import LinkButton from '../../../LinkButton/LinkButton';
import { Review } from '../../../../../sanity/types/trustPilot';
import { getImageUrl } from '../../../../../sanity/helper';

const Card = ({ item }: { item: Review }) => {
  return (
    <div className={styles.cardWrapper}>
      <div className={styles.card}>
        <div className={styles.imageWrap}>
          <img
            className={styles.image}
            alt="image"
            src={getImageUrl(item?.bannerImage)}
          />
        </div>
        <Flex className={styles.content} direction="column">
          <Commas />
          <Text fontSize={18} fontWeight="medium">
            {item?.review}
          </Text>
          <Flex className={styles.picture} gap="16px" alignItems="center">
            <div className={styles.image}>
              <img src={getImageUrl(item?.details?.image)} alt="image" />
            </div>
            <Flex className={styles.text} direction="column">
              <H5>{item?.details?.author}</H5>
              <Text fontSize={18} fontWeight="medium">
                {item?.details?.description}
              </Text>
            </Flex>
          </Flex>
        </Flex>
      </div>
      <Flex justifyContent="center" alignItems="center">
        <LinkButton
          target
          href="https://www.tripadvisor.in/Attraction_Review-g304551-d21012003-Reviews-Swagatam_Tours_India-New_Delhi_National_Capital_Territory_of_Delhi.html"
          variant="outlined"
        >
          Read more on Trustpilot
        </LinkButton>
      </Flex>
    </div>
  );
};

export default Card;
