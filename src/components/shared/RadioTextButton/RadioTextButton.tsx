import { useState } from 'react';
import styles from './RadioTextButton.module.scss';

interface Props {
  name: string;
  icon?: React.ReactNode;
  label: string;
  defaultChecked?: boolean;
  onChange?: (value: { name: string; isChecked: boolean }) => void;
  type?: 'radio' | 'checkbox';
  isDisabled?: boolean;
}
const RadioTextButton: React.FC<Props> = ({
  name,
  icon,
  label,
  type,
  onChange,
  defaultChecked = false,
  isDisabled,
}) => {
  const [isChecked, setIsChecked] = useState(defaultChecked);

  const handleChange = () => {
    if (type === 'radio') {
      setIsChecked(true);
      onChange && onChange({ name, isChecked: true });
    } else if (type === 'checkbox') {
      const newChecked = !isChecked;
      setIsChecked(newChecked);
      onChange && onChange({ name, isChecked: newChecked });
    }
  };

  return (
    <div className={styles.radioWrap}>
      <label className={styles.label}>
        <input
          onChange={handleChange}
          type={type}
          checked={type === 'radio' ? defaultChecked : isChecked}
          name={name}
          disabled={isDisabled}
        />
        <span className={styles.checkmark}>
          {icon && icon}
          <p>{label}</p>
        </span>
      </label>
    </div>
  );
};

export default RadioTextButton;
