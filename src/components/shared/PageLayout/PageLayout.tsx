import clsx from 'clsx';

import styles from './PageLayout.module.scss';
import Header from '../Header/Header';
import Footer from '../Footer/Footer';
import { Outlet, useLocation } from 'react-router-dom';
import { Suspense, useEffect } from 'react';
import { useSelector } from 'react-redux';
import { RootState } from '../../../store/store';
import ErrorTemplate from '../Error/Error';
import CraftTrip from '../common/CraftTrip/CraftTrip';
import { useGetCountryStates } from '../../../hooks/countryAndState/useGetCountryStates';
import { AnimatePresence } from 'framer-motion';
import { ReactLenis } from 'lenis/react';
import { useGetCountryByName } from '../../../hooks/countryAndState/useGetCountryByName';
import AppLoader from '../common/AppLoader/AppLoader';
import { motion } from 'framer-motion';
// import Close from '../../../assets/icons/Close';

export interface PageLayoutProps {
  children?: React.ReactNode;
  className?: string;
}
const PageLayout: React.FC<PageLayoutProps> = ({ className }) => {
  const { error } = useSelector((state: RootState) => state.error);
  const { pathname } = useLocation();
  const { isLoading: countriesStatesLoading } = useGetCountryStates();
  const { isLoading: countryLoading } = useGetCountryByName('india');
  // const [showMaintenance, setShowMaintenance] = useState<boolean>(true);

  const isCraftTripVisible = useSelector(
    (state: RootState) => state.isCraftTripVisible
  );

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  useEffect(() => {
    if (isCraftTripVisible) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isCraftTripVisible]);

  if (error?.errorText) {
    return <ErrorTemplate error={error} />;
  }

  if (countriesStatesLoading || countryLoading)
    return (
      <AnimatePresence initial={false}>
        <AppLoader />
      </AnimatePresence>
    );

  return (
    <>
      {/* {showMaintenance && (
        <div className={styles.maintenance}>
          ⚠️ Site Under Maintenance
          <span onClick={() => setShowMaintenance(false)}>
            <Close />
          </span>
        </div>
      )} */}
      <AnimatePresence initial={false}>
        <motion.div
          key="mainContent"
          initial={{ opacity: 1 }}
          animate={{ opacity: 1 }}
          transition={{ type: 'tween', duration: 0.3 }}
        >
          <Header />
          <main className={clsx(styles.main, className)}>
            <ReactLenis root key={pathname}>
              <Suspense fallback={null}>
                <Outlet />
              </Suspense>
            </ReactLenis>
          </main>
          <Footer />
          {isCraftTripVisible && <CraftTrip />}
        </motion.div>
      </AnimatePresence>
    </>
  );
};

export default PageLayout;
