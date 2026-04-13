import Select from 'react-select';
import styles from './SelectSearch.module.scss';
import { useState } from 'react';
import Search from '../../../assets/icons/Search';
import useScreenSize from '../../../hooks/useScreenSize';
import clsx from 'clsx';

interface Props {
  options: any;
  onChange: any;
}
const SelectSearch: React.FC<Props> = ({ options, onChange }) => {
  const [selectedOption, setSelectedOption] = useState<any>(null);
  const isMobile = useScreenSize(768);
  const [hasContent, setHasContent] = useState<boolean>(false);

  const handleChange = (data: any) => {
    setSelectedOption(data);
    setHasContent(!!data);
    onChange(data);
  };

  const handleFocus = () => setHasContent(true);
  const handleBlur = () => setHasContent(!!selectedOption);

  return (
    <div className={styles.wrap}>
      <Select
        className={styles.select}
        defaultValue={selectedOption}
        onChange={handleChange}
        onFocus={handleFocus}
        onBlur={handleBlur}
        options={options}
        placeholder=""
        components={{ DropdownIndicator: CustomDropdownIndicator }}
        styles={{
          placeholder: (provided) => ({
            ...provided,
            fontSize: isMobile ? '12px' : '16px',
            fontWeight: 400,
            letterSpacing: '-0.32px',
            color: '#848381',
            paddingLeft: isMobile ? '7px' : '8px',
          }),
          option: (provided, state) => ({
            ...provided,
            backgroundColor: state.isSelected
              ? '#ff5521' // Background color when selected
              : state.isFocused
              ? '#f2e4da' // Background color when focused (hover)
              : '#fdf9f6', // Default background color
            color: state.isSelected
              ? '#fdf9f6' // Text color when selected
              : state.isFocused
              ? '#848381' // Text color when focused (hover)
              : '#848381', // Default text color
            fontSize: isMobile ? '12px' : '14px', // Font size for the options
            padding: '10px', // Padding for the options
            cursor: 'pointer', // Cursor appearance
            ':active': {
              backgroundColor: '#ff5521', // Active option background color
              color: '#fdf9f6', // Active option text color
            },
          }),
          control: (provided, state) => ({
            ...provided,
            height: '100%', // Set height to 100%
            width: '100%', // Set width to 100%
            backgroundColor: 'transparent', // Make background transparent
            borderColor: state.isFocused ? '#cfcfce' : '#cfcfce', // Change border color based on focus
            boxShadow: 'none',
            ':hover': {
              borderColor: '#cfcfce', // Border color on hover
            },
          }),
          singleValue: (provided) => ({
            ...provided,
            fontFamily: 'Gilroy-medium', // Add your desired font family here
            color: '#000000',
            paddingLeft: isMobile ? '2px' : '10px',
            fontSize: isMobile ? '12px' : '',
          }),

          menu: (provided) => ({
            ...provided,
            maxHeight: '400px', // Max height of the dropdown
            zIndex: 10, // Ensures the dropdown is above other elements
            height: 'auto', // Ensures the height adjusts based on the content
            backgroundColor: '#fdf9f6', // Background color of the menu
            borderRadius: '4px', // Optional: Rounded corners for the dropdown
            boxShadow: '0 4px 10px rgba(0, 0, 0, 0.1)', // Optional: Shadow for the dropdown
          }),
          indicatorSeparator: (provided) => ({
            ...provided,
            width: 0,
          }),
          input: (provided) => ({
            ...provided,
            paddingLeft: isMobile ? '8px' : '10px', // Adjust padding as needed
            fontSize: isMobile ? '12px' : '16px',
          }),
          dropdownIndicator: (provided, state) => ({
            ...provided,
            color: '#989796',
            padding: isMobile ? '0 12px' : '0 18px', // Adjust padding for better alignment
            borderLeft: 'none',
            ...(state.isFocused && {
              color: '#989796', // Maintain color on focus
            }),
          }),
        }}
      />
      <span className={clsx(styles.span, hasContent && styles.hasContent)}>
        Destination
      </span>
    </div>
  );
};

export default SelectSearch;

const CustomDropdownIndicator = (props: any) => {
  const { getStyles, innerRef, innerProps } = props;
  return (
    <div
      className={styles.searchIcon}
      ref={innerRef}
      {...innerProps}
      style={getStyles('dropdownIndicator', props)}
    >
      <Search />
    </div>
  );
};
