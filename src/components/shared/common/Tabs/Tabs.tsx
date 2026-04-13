import clsx from 'clsx';
import Flex from '../../Flex/Flex';
import { H6 } from '../../Text/Text';
import styles from './Tabs.module.scss';
import { useState } from 'react';

interface Tab {
  label: string;
  value: string | number;
}

interface Props {
  tabs: Tab[];
  className?: string;
  defaultActiveTab?: number;
  onTabChange?: (value: string | number) => void;
}
const Tabs: React.FC<Props> = ({
  className,
  defaultActiveTab,
  onTabChange,
  tabs,
}) => {
  const [activeTab, setActiveTab] = useState(
    defaultActiveTab ? defaultActiveTab : 0
  );

  const handleTabClick = (tab: any, index: number) => {
    setActiveTab(index);
    if (onTabChange) {
      onTabChange(tab?.value);
    }
  };

  return (
    <Flex
      className={clsx(styles.tabsWrap, className)}
      justifyContent="center"
      alignItems="center"
    >
      {tabs.map((tab, index) => (
        <Flex
          key={index}
          justifyContent="center"
          alignItems="center"
          className={clsx(styles.item, {
            [styles.active]: activeTab === index,
          })}
          onClick={() => handleTabClick(tab, index)}
        >
          <H6 className={clsx(styles.tab)}>{tab.label}</H6>
        </Flex>
      ))}
    </Flex>
  );
};

export default Tabs;
