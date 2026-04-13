import PrivacyPolicy from '../components/PrivacyPolicy/PrivacyPolicy';
import Breadcrumbs from '../components/shared/common/Breadcrumbs/Breadcrumbs';
import { AnimatePresence } from 'framer-motion';
import CustomHead from '../components/shared/CustomHead/CustomHead';

const Privacy = () => {
  const breadCrumbPaths = [
    {
      label: 'Privacy policy',
      href: '',
    },
  ];
  return (
    <>
      <CustomHead title={'Privacy'} />
      <AnimatePresence mode="wait">
        <Breadcrumbs paths={breadCrumbPaths} />
        <PrivacyPolicy />
      </AnimatePresence>
    </>
  );
};

export default Privacy;
