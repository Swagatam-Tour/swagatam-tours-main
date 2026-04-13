import React, { ChangeEvent, useState } from 'react';
import styles from './Inputs.module.scss';
import clsx from 'clsx';
import { ColorsEnum } from '../../../enums/ColorsEnum';

interface InputProps {
  label?: string;
  type?: string;
  placeholder?: string;
  value?: string | number;
  onChange?: (event: ChangeEvent<HTMLInputElement>) => void;
  className?: string;
  [key: string]: any;
  color?: ColorsEnum;
  name: string;
  isRequired?: boolean;
  readonly?: boolean;
}

const InputV2: React.FC<InputProps> = ({
  label = false,
  type = 'text',
  placeholder = '',
  value,
  onChange,
  className = '',
  color,
  name,
  isRequired = false,
  readonly = false,
  ...props
}) => {
  // const [hasContent, setHasContent] = useState(false);
  const [isInvalid, setIsInvalid] = useState<boolean>(false);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    // setHasContent(e.target.value.trim() !== ''); // Check if the input has content
    setIsInvalid(false);
    if (onChange) onChange(e); // Call the parent onChange handler if provided
  };
  return (
    <div
      className={clsx(
        styles.inputV2,
        value !== '' && styles.hasContent,
        className
      )}
    >
      <input
        onBlur={() => (value !== '' ? setIsInvalid(false) : setIsInvalid(true))}
        value={value}
        name={name}
        type={type}
        onChange={handleInputChange}
        readOnly={readonly}
        {...props}
        required={isRequired}
        className={clsx(isInvalid && isRequired ? styles.isInvalid : '')}
      />
      {placeholder && (
        <span>
          {placeholder} {isRequired && <sup>*</sup>}
        </span>
      )}
    </div>
  );
};

export default InputV2;
