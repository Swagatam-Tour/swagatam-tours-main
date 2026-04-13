import Landing from '../components/Landing/Landing';
import { AnimatePresence } from 'framer-motion';
import CustomHead from '../components/shared/CustomHead/CustomHead';

const Home = () => {
  return (
    <>
      <CustomHead />
      <AnimatePresence mode="wait">
        <Landing />
      </AnimatePresence>
    </>
  );
};

export default Home;
