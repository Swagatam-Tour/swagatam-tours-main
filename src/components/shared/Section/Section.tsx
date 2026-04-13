import React, { forwardRef } from 'react';
import styles from './Section.module.scss';
import clsx from 'clsx';

export interface Props {
  className?: string;
  children: React.ReactNode;
  lenisPrevent?: boolean;
}

// Use forwardRef to pass the ref to the div element
const Section = forwardRef<HTMLDivElement, Props>(
  ({ className, children, lenisPrevent }, ref) => {
    return (
      <div
        className={clsx(styles.section, className)}
        ref={ref}
        data-lenis-prevent={lenisPrevent || undefined}
      >
        {children}
      </div>
    );
  }
);

export default Section;
