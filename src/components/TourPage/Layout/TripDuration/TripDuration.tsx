import clsx from 'clsx';
import Flex from '../../../shared/Flex/Flex';
import styles from './TripDuration.module.scss';
import { useEffect, useState } from 'react';

interface Props {
  onClick: (value: string) => void;
  data: { title: string }[];
}

const TripDuration: React.FC<Props> = ({ onClick, data }) => {
  const [activeDuration, setActiveDuration] = useState<string>('');
  useEffect(() => {
    if (data?.[0]?.title && activeDuration == '') {
      setActiveDuration(data?.[0]?.title);
    }
  }, [data, activeDuration]);

  return (
    <Flex alignItems="center" gap="20px" flexWrap="wrap">
      {data.map((item, index) => {
        return (
          <div
            key={index}
            onClick={() => {
              onClick(item.title);
              setActiveDuration(item.title);
            }}
            className={clsx(
              styles.button,
              item.title === activeDuration && styles.active
            )}
          >
            {item.title}
          </div>
        );
      })}
    </Flex>
  );
};

export default TripDuration;
