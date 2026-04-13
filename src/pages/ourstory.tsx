import OurStoryPage from '../components/OurStoryPage/OurStoryPage';
import Breadcrumbs from '../components/shared/common/Breadcrumbs/Breadcrumbs';
import { AnimatePresence } from 'framer-motion';
import CustomHead from '../components/shared/CustomHead/CustomHead';

const OurStory = () => {
  const breadCrumbPaths = [
    {
      label: 'Our story',
      href: '',
    },
  ];
  return (
    <>
      <CustomHead title={'Our story'} />
      <AnimatePresence mode="wait">
        <Breadcrumbs paths={breadCrumbPaths} />
        <OurStoryPage />
      </AnimatePresence>
    </>
  );
};

export default OurStory;
