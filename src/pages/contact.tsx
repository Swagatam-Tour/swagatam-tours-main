import ContactUs from '../components/ContactUs/ContactUs';
import Breadcrumbs from '../components/shared/common/Breadcrumbs/Breadcrumbs';
import { AnimatePresence } from 'framer-motion';
import CustomHead from '../components/shared/CustomHead/CustomHead';

const Contact = () => {
  const breadCrumbPaths = [
    {
      label: 'Contact',
      href: '',
    },
  ];
  return (
    <>
      <CustomHead title={'Contact'} />
      <AnimatePresence mode="wait">
        <Breadcrumbs paths={breadCrumbPaths} />
        <ContactUs />
      </AnimatePresence>
    </>
  );
};

export default Contact;
