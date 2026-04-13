import React, { LinkHTMLAttributes } from 'react';
import styles from './LinkButton.module.scss';
import clsx from 'clsx';
import { Link } from 'react-router-dom';
import TrendDown from '../../../assets/icons/TrendDown';

interface Props extends LinkHTMLAttributes<HTMLAnchorElement> {
  children: React.ReactNode;
  className?: string;
  variant?:
    | 'solid'
    | 'outlined'
    | 'outlined-white'
    | 'outlined-black'
    | 'solid-white';

  singleBorder?: boolean;
  isLoading?: boolean;
  isSuccess?: boolean;
  target?: boolean;
}

const LinkButton: React.FC<Props> = ({
  children,
  className,
  variant,
  singleBorder = false,
  href,
  isLoading,
  isSuccess,
  target = false,
  ...props
}) => {
  return (
    <Link
      target={target ? '_blank' : '_self'}
      to={href ? href : ''}
      className={clsx(
        styles.button,
        {
          [styles.outlined]: variant === 'outlined',
          [styles.outlinedWhite]: variant === 'outlined-white',
          [styles.outlinedBlack]: variant === 'outlined-black',
          [styles.white]: variant === 'solid-white',
          [styles.singleBorder]: singleBorder,
        },
        className
      )}
      {...props}
    >
      {children}
      {isLoading ? <></> : isSuccess ? <></> : <TrendDown />}
    </Link>
  );
};

export default LinkButton;
