import { useEffect, useState } from 'react';
import ChevronDown from '../../../../../assets/icons/ChevronDown';
import { ColorsEnum } from '../../../../../enums/ColorsEnum';
import Country from '../../../common/DestinationDropdown/Country/Country';
import Flex from '../../../Flex/Flex';
import { P } from '../../../Text/Text';
import styles from './DestinationLayer.module.scss';
import State from '../../../common/DestinationDropdown/State/State';
import clsx from 'clsx';
import NoDataFound from '../../../common/NoDataFound/NoDataFound';
import useQueryParams from '../../../../../hooks/useQueryParams';
import { Link } from 'react-router-dom';
import StaggerAnimation from '../../AnimationConatiners/StaggerAnimation';
import { useInView } from 'react-intersection-observer';
import { useGetCountryStates } from '../../../../../hooks/countryAndState/useGetCountryStates';

interface Props {
  onBack?: () => void;
}
const DestinationLayer: React.FC<Props> = ({ onBack }) => {
  const params = useQueryParams();

  const { data: countriesStates, isLoading: isCountryStatesLoading } =
    useGetCountryStates();
  const [selectedCountry, setSelectedCountry] = useState<number | undefined>();

  const handleCountrySelect = (index: number) => {
    setSelectedCountry((prev) => (prev === index ? undefined : index));
  };

  const [ref, inView] = useInView({
    triggerOnce: false,
    threshold: 0.1,
  });

  useEffect(() => {
    const index = countriesStates?.findIndex((obj) =>
      Object.values(obj).includes(params.destination)
    );
    setSelectedCountry(index);
  }, []);

  const stateList =
    selectedCountry !== undefined &&
    countriesStates?.[selectedCountry]?.states?.map((state, index) => (
      <State
        isActive={Object.values(params).includes(state.slug)}
        destinationSlug={countriesStates?.[selectedCountry].slug}
        title={state.title}
        href={state.slug}
        key={index}
        isState={true}
      />
    ));

  // Determine if we should show tours instead of states
  const tourList =
    selectedCountry !== undefined &&
    countriesStates?.[selectedCountry]?.allListedtours?.map((tour, index) => (
      <State
        isActive={Object.values(params).includes(tour.slug)}
        destinationSlug={countriesStates?.[selectedCountry].slug}
        key={index}
        title={tour.title}
        href={tour.slug}
        isState={false}
      />
    ));

  if (isCountryStatesLoading) return;

  return (
    <div className={styles.destinationLayer} ref={ref}>
      <Flex
        alignItems="center"
        gap="8px"
        className={styles.back}
        onClick={onBack}
      >
        <ChevronDown />
        <P fontWeight="regular" color={ColorsEnum.Neutral300}>
          Destination
        </P>
      </Flex>
      {countriesStates?.map((country, index) => {
        return (
          <StaggerAnimation index={index} inView={inView} key={index}>
            <div
              className={clsx(
                styles.countryStateWrap,
                selectedCountry === index && styles.openStates
                // (Object.values(params).includes(country..slug) &&
                //   styles.openStates)
              )}
            >
              <div onClick={() => handleCountrySelect(index)}>
                <Country
                  isActive={Object.values(params).includes(country.slug)}
                  description={country.description}
                  name={country.title}
                  image={country.image}
                  key={index}
                />
                <ChevronDown />
              </div>
              <ul className={clsx(styles.statesWrap)}>
                {selectedCountry !== undefined &&
                countriesStates?.[selectedCountry]?.title !== 'India'
                  ? tourList || <NoDataFound />
                  : stateList || <NoDataFound />}
                <Link
                  to={`destination/${country.slug}`}
                  className={styles.discover}
                >
                  <li>Discover More</li>
                </Link>
              </ul>
            </div>
          </StaggerAnimation>
        );
      })}
    </div>
  );
};

export default DestinationLayer;
//adding comment
