import { ColorsEnum } from '../../../../../enums/ColorsEnum';
import LinkButton from '../../../LinkButton/LinkButton';
import { H2 } from '../../../Text/Text';
import styles from './CraftSentQuery.module.scss';
import clsx from 'clsx';
import { Text } from '../../../../shared/Text/Text';
import { useDispatch } from 'react-redux';
import { setIsCraftTripVisible } from '../../../../../store/slices/craftTripSlice';

interface Props {
  onClick?: () => void;
  isVisible?: boolean;
  heading?: string;
  subHeading?: string;
  isImageVisbile?: boolean;
  ctaText?: string;
}
const CraftSentQuery: React.FC<Props> = ({
  isVisible,
  heading = 'Embark on your Next Adventure!',
  subHeading = '~ takes less than a minute',
  ctaText = 'Lets start',
}) => {
  const dispatch = useDispatch();
  return (
    <div className={clsx(styles.content, isVisible && styles.visible)}>
      <div>
        <H2 fontWeight="medium">{heading}</H2>
        <Text fontSize={18} fontWeight="medium" color={ColorsEnum.Black80}>
          {subHeading}
        </Text>
        <LinkButton
          onClick={() => dispatch(setIsCraftTripVisible(false))}
          variant="outlined"
        >
          {ctaText}
        </LinkButton>
      </div>
    </div>
  );
};

export default CraftSentQuery;
