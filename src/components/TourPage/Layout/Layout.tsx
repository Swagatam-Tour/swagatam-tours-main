import clsx from 'clsx';
import Form from '../../shared/common/Form/Form';
import Container from '../../shared/Container/Container';
import Amenities from './Amenities/Amenities';
import Heading from './Heading/Heading';
import styles from './Layout.module.scss';
import TripDuration from './TripDuration/TripDuration';
import Highlights from './Highlights/Highlights';
import TripDetails from './TripDetails/TripDetails';
import { Tour, TripDetail } from '../../../sanity/types/tour';
import { useEffect, useState } from 'react';
import Flex from '../../shared/Flex/Flex';
import Button from '../../shared/Button/Button';
import Download from '../../../assets/icons/Download';

interface Props {
  toPdf?: any;
  tour: Tour;
  setTemplateData?: any;
}
const Layout: React.FC<Props> = ({ tour, toPdf, setTemplateData }) => {
  const durationData =
    tour?.tripDetails
      ?.filter((trip) => trip.duration)
      ?.map((trip) => ({ title: trip.duration })) ?? [];
  const [selectedDuration, setSelectedDuration] = useState('');
  const [selectedTripDetails, setSelectedTripDetails] =
    useState<TripDetail | null>(null);

  useEffect(() => {
    if (durationData?.[0]?.title && selectedDuration == '') {
      setSelectedDuration(durationData[0].title);
    }
  }, [tour, durationData]);

  useEffect(() => {
    const tripDetail = tour?.tripDetails?.find(
      (detail) => detail.duration === selectedDuration
    );
    setSelectedTripDetails(tripDetail || null);
    setTemplateData(tripDetail || null);
  }, [selectedDuration, tour]);

  return (
    <div className={styles.layout}>
      <div className={styles.left}>
        <Heading tour={tour} />
        {durationData.length > 0 && (
          <div className={styles.section}>
            <p className={styles.smallHeading}>Select trip duration</p>
            <TripDuration
              data={durationData}
              onClick={(val) => setSelectedDuration(val)}
            />
          </div>
        )}
        <Container className={styles.tabContent} spacing={false}>
          {selectedTripDetails?.facilities && (
            <div className={clsx(styles.section, styles.amenities)}>
              <Amenities data={selectedTripDetails.facilities} />
            </div>
          )}
          {selectedTripDetails?.highlights && (
            <div className={clsx(styles.section, styles.highlights)}>
              <p className={styles.bigHeading}>Trip Highlights</p>
              <Highlights data={selectedTripDetails?.highlights} />
            </div>
          )}
          {selectedTripDetails &&
            selectedTripDetails.itineary &&
            selectedTripDetails?.itineary.length > 0 && (
              <div className={clsx(styles.section, styles.details)}>
                <Flex justifyContent="space-between">
                  <p className={styles.bigHeading}>Trip details</p>
                  <Button
                    className={styles.downloadTrip}
                    variant="outlined"
                    onClick={() => toPdf()}
                  >
                    Download Itinerary <Download />
                  </Button>
                </Flex>
                <div>
                  <TripDetails tripDetails={selectedTripDetails} />
                </div>
              </div>
            )}
        </Container>
      </div>
      <div className={styles.right}>
        <Form
          isTourForm
          price={selectedTripDetails?.tripBudget}
          tourPackage={selectedDuration}
          destination={tour?.title}
          heading="Request price for your trip"
          isTravelInfoVisible
          isDestionationsVisible={false}
          className={styles.Tourform}
          coupleClassName={styles.tourFormCouple}
          buttonClassName={styles.tourFormButton}
        />
      </div>
    </div>
  );
};

export default Layout;
