import HolidayType from '../../components/HolidayType/HolidayType';
import Breadcrumbs from '../../components/shared/common/Breadcrumbs/Breadcrumbs';
import Loader from '../../components/shared/common/Loader/Loader';
import CustomHead from '../../components/shared/CustomHead/CustomHead';
import { useGetHolidayTypes } from '../../hooks/holidayTypes/useGetHolidayTypes';
import useQueryParams from '../../hooks/useQueryParams';
import { getHolidayTypeNameBySlug } from '../../utils/getSlugName';
import { AnimatePresence } from 'framer-motion';

const Type = () => {
  const params = useQueryParams();
  const { data, isLoading } = useGetHolidayTypes();
  const title = getHolidayTypeNameBySlug(params.type, data);

  if (isLoading) return <Loader />;
  const breadCrumbPaths = [
    {
      label: 'Holiday Type',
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
        <HolidayType />
      </AnimatePresence>
    </>
  );
};

export default Type;
