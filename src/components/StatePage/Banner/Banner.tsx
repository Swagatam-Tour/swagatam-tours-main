import styles from './Banner.module.scss';
import Flex from '../../shared/Flex/Flex';
import Block from './Block/Block';
import { State } from '../../../sanity/types/state';
import { getImageUrl } from '../../../sanity/helper';

const Banner = ({ data }: { data: State }) => {
  return (
    <div className={styles.banner}>
      <div className={styles.image}>
        {data?.image && <img src={getImageUrl(data?.image)} alt="image" />}
      </div>
      <Flex
        justifyContent="space-around"
        className={styles.contentWrap}
        gap="16px"
      >
        {data?.stateDetails?.timeVisit && (
          <Block
            title="Best time to visit"
            value={data?.stateDetails?.timeVisit}
          />
        )}
        {data?.stateDetails?.capital && (
          <Block title="Capital City" value={data?.stateDetails?.capital} />
        )}
        {data?.stateDetails?.avgTemp && (
          <Block title="Must Visit" value={data?.stateDetails?.avgTemp} />
        )}
        {data?.stateDetails?.languages && (
          <Block title="Languages" value={data?.stateDetails?.languages} />
        )}
        {data?.stateDetails?.area && (
          <Block title="Ideal trip duration" value={data?.stateDetails?.area} />
        )}
      </Flex>
    </div>
  );
};

export default Banner;
