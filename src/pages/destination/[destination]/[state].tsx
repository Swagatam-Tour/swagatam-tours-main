import Breadcrumbs from '../../../components/shared/common/Breadcrumbs/Breadcrumbs';
import Loader from '../../../components/shared/common/Loader/Loader';
import CustomHead from '../../../components/shared/CustomHead/CustomHead';
import StatePage from '../../../components/StatePage/StatePage';
import { useGetCountryStates } from '../../../hooks/countryAndState/useGetCountryStates';
import useQueryParams from '../../../hooks/useQueryParams';
import {
  getDestinationNameBySlug,
  getStateNameBySlug,
} from '../../../utils/getSlugName';
import { AnimatePresence } from 'framer-motion';

const State = () => {
  const params = useQueryParams();
  const { data: countryStates, isLoading } = useGetCountryStates();
  const title = getStateNameBySlug(params.state, countryStates);

  if (isLoading) return <Loader />;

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
        <StatePage />
      </AnimatePresence>
    </>
  );
};

export default State;
