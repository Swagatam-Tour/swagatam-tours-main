import { Link } from 'react-router-dom';
import { ColorsEnum } from '../../../enums/ColorsEnum';
import Flex from '../../shared/Flex/Flex';
import { H6, Text } from '../../shared/Text/Text';
import styles from './LeftContent.module.scss';
import { SwagatmInfoEnum } from '../../../enums/SwagatamInfo';

const LeftContent = () => {
  return (
    <div className={styles.content}>
      <Text fontSize={60} fontWeight="semibold" className={styles.heading}>
        Speak to our experts
      </Text>
      <H6
        fontWeight="medium"
        className={styles.contactText}
        color={ColorsEnum.Neutral100}
      >
        For the moments when you need a more human touch, or simply more
        details. Our working hours are 9 AM to 9 PM IST. We have an average
        response time of 3 hours, so you can plan your next trip uninterrupted.
      </H6>
      <Flex className={styles.bottom} justifyContent="space-between" gap="16px">
        <Flex direction="column" gap="16px" className={styles.part}>
          <H6 fontWeight="semibold">Travel Queries </H6>
          <Link to={`tel:${SwagatmInfoEnum.TRAVEL_NUMBER}`}>
            <H6 fontWeight="medium" color={ColorsEnum.Neutral100}>
              Call : {SwagatmInfoEnum.TRAVEL_NUMBER}
            </H6>
          </Link>
          <Link
            to={`mailto:${SwagatmInfoEnum.TRAVEL_EMAIL}`}
            style={{ whiteSpace: 'nowrap' }}
          >
            <H6 fontWeight="medium" color={ColorsEnum.Neutral100}>
              Email: {SwagatmInfoEnum.TRAVEL_EMAIL}
            </H6>
          </Link>

          <H6 fontWeight="medium" color={ColorsEnum.Neutral100}>
            Office: {SwagatmInfoEnum.TRAVEL_ADDRESS}
          </H6>
        </Flex>
        {/* <Flex direction="column" gap="16px" className={styles.part}>
          <H6 fontWeight="semibold">Business Queries </H6>
          <Link to={`tel:${SwagatmInfoEnum.BUSINESS_NUMBER}`}>
            <H6 fontWeight="medium" color={ColorsEnum.Neutral100}>
              Call : {SwagatmInfoEnum.BUSINESS_NUMBER}
            </H6>
          </Link>
          <Link to={'mailto:sales@swagatam.com'}>
            <H6 fontWeight="medium" color={ColorsEnum.Neutral100}>
              Email: {SwagatmInfoEnum.BUSINESS_EMAIL}
            </H6>
          </Link>

          <H6 fontWeight="medium" color={ColorsEnum.Neutral100}>
            Office: {SwagatmInfoEnum.BUSINESS_ADDRESS}
          </H6>
        </Flex> */}
      </Flex>
    </div>
  );
};

export default LeftContent;
