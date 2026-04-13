import React, { forwardRef, CSSProperties } from 'react';

interface FlexProps extends Omit<CSSProperties, 'direction'> {
  direction?: 'row' | 'column' | 'row-reverse' | 'column-reverse';
  justify?:
    | 'flex-start'
    | 'flex-end'
    | 'center'
    | 'space-between'
    | 'space-around';
  align?: 'flex-start' | 'flex-end' | 'center' | 'stretch' | 'baseline';
  wrap?: 'nowrap' | 'wrap' | 'wrap-reverse';
  gap?: string;
  children?: React.ReactNode;
  className?: string;
  onClick?: () => void;
  styles?: CSSProperties;
}

const Flex = forwardRef<HTMLDivElement, FlexProps>(
  (
    {
      children,
      direction = 'row',
      justify = 'flex-start',
      align = 'flex-start',
      wrap = 'nowrap',
      gap = '0',
      className,
      onClick,
      styles,
      ...props
    },
    ref
  ) => {
    const style: CSSProperties = {
      display: 'flex',
      flexDirection: direction,
      justifyContent: justify,
      alignItems: align,
      flexWrap: wrap,
      gap,
      ...styles,
      ...props,
    };

    return (
      <div ref={ref} style={style} className={className} onClick={onClick}>
        {children}
      </div>
    );
  }
);

export default Flex;
