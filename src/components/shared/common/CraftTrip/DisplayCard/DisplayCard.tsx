import { ColorsEnum } from '../../../../../enums/ColorsEnum';
import LinkButton from '../../../LinkButton/LinkButton';
import { H2, Text } from '../../../Text/Text';
import styles from './DisplayCard.module.scss';
import dummyImage from '../../../../../assets/images/4.jpg';
import clsx from 'clsx';

interface Props {
  onClick?: () => void;
  isVisible?: boolean;
  heading?: string;
  subHeading?: string;
  isImageVisbile?: boolean;
  ctaText?: string;
}
const Card: React.FC<Props> = ({
  onClick,
  isVisible,
  heading = 'A few questions away from the perfect itinerary',
  subHeading = '~ In under a minute',
  isImageVisbile = true,
  ctaText = 'Let’s Begin!',
}) => {
  return (
    <div className={clsx(styles.content, isVisible && styles.visible)}>
      <div>
        <H2 fontWeight="medium">{heading}</H2>
        <Text fontSize={18} fontWeight="medium" color={ColorsEnum.Black80}>
          {subHeading}
        </Text>
        <LinkButton onClick={onClick} variant="outlined">
          {ctaText}
        </LinkButton>
      </div>

      {isImageVisbile && (
        <div className={styles.image}>
          <img src={dummyImage} alt="image" />
        </div>
      )}
    </div>
  );
};

export default Card;
