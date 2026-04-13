import React from 'react';
import styles from './ItineraryTemplate.module.scss';
import logo from '../../../../assets/images/logo.svg';
import TripDetails from '../TripDetails/TripDetails';
import { TripDetail } from '../../../../sanity/types/tour';
import { Text } from '../../../shared/Text/Text';
import Flex from '../../../shared/Flex/Flex';
import { ColorsEnum } from '../../../../enums/ColorsEnum';

interface PDFTemplateProps {
  data: TripDetail | null;
  templateRef: React.RefObject<HTMLDivElement>;
  tourName?: string;
}

const ItineraryTemplate: React.FC<PDFTemplateProps> = ({
  data,
  templateRef,
  tourName,
}) => {
  return (
    <div
      ref={templateRef}
      style={{
        position: 'absolute',
        top: 0,
        left: 0,
        width: '210mm',
        padding: '5mm',
        backgroundColor: '#fff',
        boxShadow: '0 0 10px rgba(0,0,0,0.1)',
        transform: 'scale(1)',
        transformOrigin: 'top left',
        zIndex: -1000,
        pointerEvents: 'none',
      }}
    >
      <Flex justifyContent="center" alignItems="cenetr">
        <img src={logo} alt="logo" />
      </Flex>
      <Flex justifyContent="center" alignItems="cenetr">
        <Text
          fontSize={26}
          fontWeight="semibold"
          color={ColorsEnum.Neutral900}
          className={styles.logoText}
        >
          Swagatam Tours
        </Text>
      </Flex>
      <Flex justifyContent="center" alignItems="cenetr" marginTop={'12px'}>
        <Text fontSize={18} fontWeight="medium" color={ColorsEnum.Neutral900}>
          Tour Itinerary - {tourName}
        </Text>
      </Flex>
      <div className={styles.data}>
        <TripDetails isTemplate={true} tripDetails={data} />
      </div>
    </div>
  );
};

export default ItineraryTemplate;
