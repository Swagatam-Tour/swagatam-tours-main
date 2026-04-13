import { Helmet } from 'react-helmet-async';
import { useLocation } from 'react-router-dom';

interface Props {
  title?: string;
  description?: string;
  keywords?: string[];
}
const CustomHead: React.FC<Props> = ({
  title = 'Swagatam tours',
  description = 'Curating memorable journeys since 1986. Swagatam has been founded on the principles of excellence, and personalisation, and is driven by a deep passion for travel. The range of our experiences can be observed across luxurious trips, cultural tours, adventurous expeditions or corporate off-sites and events.',
  keywords = [
    'Best travel packages in India',
    'India holiday packages',
    'Customized India tours',
    'Honeymoon destinations in India',
  ],
}) => {
  const params = useLocation();
  const isHome = params.pathname === '/';
  return (
    <Helmet>
      <title>{isHome ? 'Swagatam tours' : `Swagatam | ${title}`}</title>
      <meta name="description" content={description} />
      <meta name="keywords" content={`${keywords}`} />
    </Helmet>
  );
};

export default CustomHead;
