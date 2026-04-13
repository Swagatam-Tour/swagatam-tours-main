import { Link } from 'react-router-dom';
import { ColorsEnum } from '../../../../enums/ColorsEnum';
import Flex from '../../Flex/Flex';
import { P } from '../../Text/Text';
import styles from './ExtraLinks.module.scss';
import Call from '../../../../assets/icons/Call';
import Mail from '../../../../assets/icons/Mail';
import clsx from 'clsx';
import { RoutesEnum } from '../../../../enums/RouteEnums';
import { SwagatmInfoEnum } from '../../../../enums/SwagatamInfo';
import { useGetCountryStates } from '../../../../hooks/countryAndState/useGetCountryStates';

const ExtraLinks = () => {
  const { data: countryStates, isLoading } = useGetCountryStates();

  if (isLoading) return;

  return (
    <Flex className={styles.extraLinks}>
      <Flex flexDirection="column" gap="12px" className={styles.firstWrap}>
        <P
          fontWeight="medium"
          className={styles.head}
          color={ColorsEnum.Neutral300}
        >
          Destination
        </P>
        {countryStates?.map((item, index) => {
          return (
            <Link
              to={`destination/${item.slug}`}
              key={index}
              className={styles.link}
            >
              <P fontWeight="medium" color={ColorsEnum.Neutral900}>
                {item.title}
              </P>
            </Link>
          );
        })}
      </Flex>
      <Flex flexDirection="column" gap="12px" className={styles.secWrap}>
        <P
          fontWeight="medium"
          className={styles.head}
          color={ColorsEnum.Neutral300}
        >
          Resources
        </P>
        <Link to={RoutesEnum.HOME} className={styles.link}>
          <P fontWeight="medium" color={ColorsEnum.Neutral900}>
            Home
          </P>
        </Link>
        <Link to={RoutesEnum.OURSTORY} className={styles.link}>
          <P fontWeight="medium" color={ColorsEnum.Neutral900}>
            Our Story
          </P>
        </Link>
        <Link to={RoutesEnum.CONTACT} className={styles.link}>
          <P fontWeight="medium" color={ColorsEnum.Neutral900}>
            Contact
          </P>
        </Link>
      </Flex>
      <Flex flexDirection="column" gap="12px" className={styles.thirdWrap}>
        <P
          fontWeight="medium"
          className={styles.head}
          color={ColorsEnum.Neutral300}
        >
          Call us
        </P>
        <Link
          to={`tel:${SwagatmInfoEnum.EXPERT_NUMBER}`}
          className={styles.link}
        >
          <Call />
          <P fontWeight="medium" color={ColorsEnum.Neutral900}>
            {SwagatmInfoEnum.EXPERT_NUMBER}
          </P>
        </Link>

        <Link
          to={`tel:${SwagatmInfoEnum.BUSINESS_NUMBER}`}
          className={styles.link}
        >
          <Call />
          <P fontWeight="medium" color={ColorsEnum.Neutral900}>
            {SwagatmInfoEnum.BUSINESS_NUMBER}
          </P>
        </Link>
        <P
          fontWeight="medium"
          className={clsx(styles.head, styles.email)}
          color={ColorsEnum.Neutral300}
        >
          Email us
        </P>
        <Link
          to={`mailto:${SwagatmInfoEnum.TRAVEL_EMAIL}`}
          className={styles.link}
        >
          <Mail />
          <P fontWeight="medium" color={ColorsEnum.Neutral900}>
            {SwagatmInfoEnum.TRAVEL_EMAIL}
          </P>
        </Link>
      </Flex>
    </Flex>
  );
};

export default ExtraLinks;
