import { H2, Text } from '../../../Text/Text';
import styles from './QuestionCard.module.scss';
import RadioTextButton from '../../../RadioTextButton/RadioTextButton';
import { CraftQuestion } from '../../../../../models/common.interface';
import clsx from 'clsx';
import { ColorsEnum } from '../../../../../enums/ColorsEnum';

interface Props {
  data: CraftQuestion;
  onChange: (value: {
    name: string;
    isChecked: boolean;
    value: string;
  }) => void;
  isVisible?: boolean;
  type?: 'radio' | 'checkbox';
  isDisabled?: boolean;
  selectedCheckboxes?: string[];
  formData?: any;
}
const QuestionCard: React.FC<Props> = ({
  data,
  onChange,
  isVisible,
  type = 'radio',
  isDisabled,
  selectedCheckboxes,
  formData,
}) => {
  return (
    <div
      className={clsx(
        styles.content,
        isVisible && styles.visible,
        isVisible && styles.spacing
      )}
    >
      <H2 fontWeight="medium">{data.question}</H2>
      {type !== 'checkbox' && (
        <Text color={ColorsEnum.Black80} fontSize={18} fontWeight="medium">
          Choose your preferred option and click "Next".
        </Text>
      )}
      {type === 'checkbox' && (
        <Text color={ColorsEnum.Black80} fontSize={18} fontWeight="medium">
          Select upto 3 options and click "Next".
        </Text>
      )}
      <div className={styles.grid}>
        {data.options.map((option, index) => {
          return (
            <RadioTextButton
              isDisabled={
                type === 'checkbox' &&
                !selectedCheckboxes?.includes(option.value)
                  ? isDisabled
                  : false
              }
              type={type}
              key={index}
              onChange={(value) => onChange({ ...value, value: option.value })}
              icon={<option.icon />}
              name={type === 'radio' ? data.question : option.value}
              label={option.label}
              defaultChecked={formData.some(
                (item: any) => item.value === option.value
              )}
            />
          );
        })}
      </div>
    </div>
  );
};

export default QuestionCard;
