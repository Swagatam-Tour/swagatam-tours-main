import { H2 } from '../../../Text/Text';
import styles from './QuestionCardForm.module.scss';
import clsx from 'clsx';
import Form from '../../Form/Form';
import { RootState } from '../../../../../store/store';
import { useSelector } from 'react-redux';
import { CarftFormData } from '../../../../../models/common.interface';
import { craftTripTemplateID } from '../../../../../constants/error';

interface Props {
  isVisible?: boolean;
  formData: CarftFormData[];
}
const QuestionCardForm: React.FC<Props> = ({ isVisible, formData }) => {
  const craftFormSuccess = useSelector(
    (state: RootState) => state.isSuccessCraft
  );
  return (
    <div className={clsx(styles.content, isVisible && styles.visible)}>
      {!craftFormSuccess ? (
        <H2 fontWeight="medium">Where should we send the itinerary to you</H2>
      ) : (
        ''
      )}
      <div className={styles.grid}>
        <Form
          isCraftForm
          isSentQueryVisible={true}
          className={styles.form}
          isTravelInfoVisible={false}
          isHeadingVisibile={false}
          isDestionationsVisible={false}
          templateID={craftTripTemplateID}
          submitLabel="Send me the itinerary"
          craftTripFormData={formData}
        />
      </div>
    </div>
  );
};

export default QuestionCardForm;
