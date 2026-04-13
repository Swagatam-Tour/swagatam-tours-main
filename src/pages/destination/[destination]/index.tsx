import DestinationPage from '../../../components/DestinationPage/DestinationPage';
import Breadcrumbs from '../../../components/shared/common/Breadcrumbs/Breadcrumbs';
import Loader from '../../../components/shared/common/Loader/Loader';
import CustomHead from '../../../components/shared/CustomHead/CustomHead';
import { useGetCountryStates } from '../../../hooks/countryAndState/useGetCountryStates';
import useQueryParams from '../../../hooks/useQueryParams';
import { getDestinationNameBySlug } from '../../../utils/getSlugName';
import { AnimatePresence } from 'framer-motion';

const Destination = () => {
  const params = useQueryParams();
  const { data: countryStates, isLoading } = useGetCountryStates();
  const title = getDestinationNameBySlug(params.destination, countryStates);

  if (isLoading) return <Loader />;

  const breadCrumbPaths = [
    {
      label: 'Destination',
      href: '',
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
        <DestinationPage />
      </AnimatePresence>
    </>
  );
};

export default Destination;
