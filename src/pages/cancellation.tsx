import CancellationsPage from '../components/CancellationsPage/CancellationsPage';
import Breadcrumbs from '../components/shared/common/Breadcrumbs/Breadcrumbs';
import { AnimatePresence } from 'framer-motion';
import CustomHead from '../components/shared/CustomHead/CustomHead';

const Cancellation = () => {
  const breadCrumbPaths = [
    {
      label: 'Cancellation policy',
      href: '',
    },
  ];
  return (
    <>
      <CustomHead title={'Cancellation'} />
      <AnimatePresence mode="wait">
        <Breadcrumbs paths={breadCrumbPaths} />
        <CancellationsPage />
      </AnimatePresence>
    </>
  );
};

export default Cancellation;
