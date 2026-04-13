import clsx from 'clsx';
import styles from './DestinationDropdown.module.scss';
import Flex from '../../Flex/Flex';
import LinkButton from '../../LinkButton/LinkButton';
import { H6, Text } from '../../Text/Text';
import { ColorsEnum } from '../../../../enums/ColorsEnum';
import Country from './Country/Country';
import State from './State/State';
import { useState } from 'react';
import NoDataFound from '../NoDataFound/NoDataFound';
import useQueryParams from '../../../../hooks/useQueryParams';
import { setIsCraftTripVisible } from '../../../../store/slices/craftTripSlice';
import { useDispatch } from 'react-redux';
import { DesktopMenuVariants } from '../../../../constants/animations';
import { motion } from 'framer-motion';
import { useGetCountryStates } from '../../../../hooks/countryAndState/useGetCountryStates';

interface Props {
  className?: string;
  isDropVisible?: boolean;
}
const DestinationDropdown: React.FC<Props> = ({ className, isDropVisible }) => {
  const { data: countriesStates, isLoading } = useGetCountryStates();

  const [hoveredCountry, setHoveredCountry] = useState<number>(0);
  const params = useQueryParams();
  const dispatch = useDispatch();

  const handleCountryHover = (index: number) => {
    setHoveredCountry(index);
  };

  const stateList = countriesStates?.[hoveredCountry]?.states?.map(
    (state, index) => (
      <State
        isActive={Object.values(params).includes(state.slug)}
        destinationSlug={countriesStates?.[hoveredCountry].slug}
        key={index}
        title={state.title}
        href={state.slug}
        isState={true}
      />
    )
  );
  // Determine if we should show tours instead of states
  const tourList = countriesStates?.[hoveredCountry]?.allListedtours?.map(
    (tour, index) => (
      <State
        isActive={Object.values(params).includes(tour.slug)}
        destinationSlug={countriesStates?.[hoveredCountry].slug}
        key={index}
        title={tour.title}
        href={tour.slug}
        isState={false}
      />
    )
  );

  if (isLoading) return;

  return (
    <motion.div
      initial="hidden"
      animate={isDropVisible ? 'visible' : 'hidden'}
      exit="exit"
      variants={DesktopMenuVariants}
      className={clsx(styles.destinationDrop, className)}
    >
      <Flex className={styles.wrapper}>
        <Flex className={styles.countries} direction="column" gap="4px">
          {countriesStates?.map((country, index) => {
            return (
              <div
                key={index}
                onMouseEnter={() => handleCountryHover(index)}
                style={{ width: '100%', maxWidth: '323px' }}
              >
                <Country
                  isActive={Object.values(params).includes(country.slug)}
                  href={country.slug}
                  description={country.description}
                  name={country.title}
                  image={country.image}
                  isHovered={hoveredCountry === index}
                />
              </div>
            );
          })}
        </Flex>
        <hr className={styles.line} />
        <div className={styles.states}>
          <Flex direction="column" gap="22px">
            <Text
              color={ColorsEnum.Neutral500}
              fontSize={18}
              fontWeight="medium"
            >
              {countriesStates?.[hoveredCountry]?.title !== 'India'
                ? `Tours in ${countriesStates?.[hoveredCountry].title}`
                : `States in ${countriesStates?.[hoveredCountry].title}`}
            </Text>
            <ul className={styles.stateList}>
              {countriesStates?.[hoveredCountry]?.title !== 'India'
                ? tourList || <NoDataFound />
                : stateList || <NoDataFound />}
            </ul>
          </Flex>
        </div>
      </Flex>
      <Flex
        className={styles.craft}
        alignItems="center"
        justifyContent="space-between"
      >
        <Flex direction="column" gap="4px">
          <H6 fontWeight="semibold">Not sure where to travel? We got you!</H6>
          <Text
            color={ColorsEnum.Neutral400}
            fontSize={18}
            fontWeight="regular"
          >
            Discover your perfect trip in just few seconds
          </Text>
        </Flex>
        <LinkButton onClick={() => dispatch(setIsCraftTripVisible(true))}>
          Craft a Trip
        </LinkButton>
      </Flex>
    </motion.div>
  );
};

export default DestinationDropdown;
