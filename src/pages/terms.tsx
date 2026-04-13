import Breadcrumbs from '../components/shared/common/Breadcrumbs/Breadcrumbs';
import { AnimatePresence } from 'framer-motion';
import TermsPage from '../components/TermsPage/TermsPage';
import CustomHead from '../components/shared/CustomHead/CustomHead';

const Privacy = () => {
  const breadCrumbPaths = [
    {
      label: 'Terms & Conditions',
      href: '',
    },
  ];
  return (
    <>
      <CustomHead title={'Terms & Conditions'} />
      <AnimatePresence mode="wait">
        <Breadcrumbs paths={breadCrumbPaths} />
        <TermsPage />
      </AnimatePresence>
    </>
  );
};

export default Privacy;
