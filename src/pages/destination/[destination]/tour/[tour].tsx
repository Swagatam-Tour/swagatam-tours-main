import Breadcrumbs from '../../../../components/shared/common/Breadcrumbs/Breadcrumbs';
import Loader from '../../../../components/shared/common/Loader/Loader';
import CustomHead from '../../../../components/shared/CustomHead/CustomHead';
import TourPage from '../../../../components/TourPage/TourPage';
import { useGetCountryStates } from '../../../../hooks/countryAndState/useGetCountryStates';
import useQueryParams from '../../../../hooks/useQueryParams';
import {
  getDestinationNameBySlug,
  getTourNameBySlug,
} from '../../../../utils/getSlugName';
import { AnimatePresence } from 'framer-motion';

const Tour = () => {
  const params = useQueryParams();
  const { data: countryStates, isLoading } = useGetCountryStates();
  const matchedCountry = countryStates?.filter(
    (item) => item.slug === params.destination
  );
  const title = getTourNameBySlug(params.tour, matchedCountry);

  if (isLoading || !matchedCountry) return <Loader />;

  const breadCrumbPaths = [
    {
      label: 'Destination',
      href: '',
    },
    {
      label: getDestinationNameBySlug(params.destination, countryStates),
      href: `/destination/${params.destination}`,
    },
    {
      label: title,
      href: '',
    },
  ];
  return (
    <>
      <CustomHead title={title} />
      <AnimatePresence mode="wait">
        <Breadcrumbs paths={breadCrumbPaths} />
        <TourPage />
      </AnimatePresence>
    </>
  );
};

export default Tour;
