import { getImageUrl } from '../../../../sanity/helper';
import { Facility } from '../../../../sanity/types/facility';
import Flex from '../../../shared/Flex/Flex';
import { H6, Text } from '../../../shared/Text/Text';
import styles from './Amenities.module.scss';

interface Props {
  data: Facility[] | undefined;
}
const Amenities: React.FC<Props> = ({ data }) => {
  return (
    <>
      {data?.map((item, index) => {
        return (
          <Flex
            key={index}
            alignItems="center"
            gap="32px"
            className={styles.amenities}
          >
            <img
              className={styles.imageIcon}
              src={getImageUrl(item.icon)}
              alt="icon"
            />
            <div>
              <H6>{item.title}</H6>
              <Text fontSize={14} fontWeight="regular">
                {item.description}
              </Text>
            </div>
          </Flex>
        );
      })}
    </>
  );
};

export default Amenities;
