import Flex from '../../Flex/Flex';
import styles from './CraftTrip.module.scss';
import logo from '../../../../assets/images/logo.svg';
import { Text } from '../../Text/Text';
import { ColorsEnum } from '../../../../enums/ColorsEnum';
import Section from '../../Section/Section';
import Close from '../../../../assets/icons/Close';
import { useDispatch } from 'react-redux';
import { setIsCraftTripVisible } from '../../../../store/slices/craftTripSlice';
import dummyImage from '../../../../assets/images/4.jpg';
import QuestionCard from './QuestionCard/QuestionCard';
import DisplayCard from './DisplayCard/DisplayCard';
import { craftQuestions } from '../../../../constants/craftQuestions';
import { useEffect, useState } from 'react';
import Navigation from './Navigation/Navigation';
import clsx from 'clsx';
import QuestionCardForm from './QuestionCardForm/QuestionCardForm';
import { CarftFormData } from '../../../../models/common.interface';
import ProgressBar from './ProgressBar/ProgressBar';
import { motion } from 'framer-motion';
import { modalsAnimation } from '../../../../constants/animations';

const CraftTrip = () => {
  const dispatch = useDispatch();
  const [visibleQuestionIndex, setVisibleQuestionIndex] = useState<number>(-1);
  const [formData, setFormData] = useState<CarftFormData[]>([]);
  const [selectedCheckboxes, setSelectedCheckboxes] = useState<string[]>([]);
  const [isCheckboxLimitReached, setIsCheckboxLimitReached] = useState(false);
  const [activeNext, setActiveNext] = useState<boolean>(false);

  const handleCloseCraftTip = () => {
    dispatch(setIsCraftTripVisible(false));
  };

  useEffect(() => {
    const questionName = 'What excites you the most on a trip?';

    if (visibleQuestionIndex === 4) {
      const data = formData?.find((item) => item.name === questionName)
        ?.value as string[];
      const selectedValues = data || [];

      setSelectedCheckboxes(selectedValues);
    }
  }, [formData]);

  const handleOnchange = (
    question: any,
    data: {
      name?: string;
      isChecked?: boolean;
      value?: string;
    },
    type?: 'radio' | 'checkbox'
  ) => {
    setActiveNext(true);
    setFormData((prevFormData: any) => {
      if (type === 'checkbox') {
        const existingEntry = prevFormData.find(
          (item: any) => item.name === question.question
        );

        let updatedFormData;

        if (data.isChecked) {
          if (existingEntry) {
            // Add value only if not already present and limit to 3 values
            let updatedValues = [...existingEntry.value, data.value].slice(
              0,
              3
            );
            updatedFormData = prevFormData.map((item: any) =>
              item.name === question.question
                ? { ...item, value: updatedValues, label: question.label }
                : item
            );
          } else {
            // Create a new entry if it doesn't exist, initializing with a single value
            updatedFormData = [
              ...prevFormData,
              {
                name: question.question,
                value: [data.value],
                label: question.label,
              },
            ];
          }
        } else {
          // Remove value and delete the entry if no values are left
          updatedFormData = prevFormData
            .map((item: any) =>
              item.name === question.question
                ? {
                    ...item,
                    value: item.value.filter((val: any) => val !== data.value),
                    label: question.label,
                  }
                : item
            )
            .filter((item: any) => item.value.length > 0);
        }

        // Check if the checkbox limit is reached
        const currentEntry = updatedFormData.find(
          (item: any) => item.name === question.question
        );
        const selectedValuesCount = currentEntry
          ? currentEntry.value.length
          : 0;

        setIsCheckboxLimitReached(selectedValuesCount >= 3);

        return updatedFormData;
      }

      if (type === 'radio') {
        // Replace or add the radio selection
        return [
          ...prevFormData.filter((item: any) => item.name !== data.name),
          { name: data.name, value: data.value, label: question.label },
        ];
      }

      return prevFormData; // Fallback for unexpected cases
    });
  };

  return (
    <motion.div
      initial="hidden"
      animate="visible"
      exit="exit"
      variants={modalsAnimation}
      className={styles.craftTrip}
      data-lenis-prevent
    >
      <Section className={styles.topSection}>
        <Flex
          justifyContent="space-between"
          alignItems="center"
          className={styles.header}
        >
          <div className={styles.logo}>
            <img src={logo} alt="logo" />
            <Text
              fontSize={26}
              fontWeight="semibold"
              color={ColorsEnum.Neutral900}
              className={styles.logoText}
            >
              Swagatam Tours
            </Text>
          </div>
          <div className={styles.icon} onClick={handleCloseCraftTip}>
            <Close />
          </div>
        </Flex>
      </Section>
      <Section
        className={clsx(
          styles.middleSection,
          visibleQuestionIndex > 0 && styles.spacing
        )}
      >
        <div
          className={clsx(
            styles.wrap,
            visibleQuestionIndex <= -1 && styles.mobile
          )}
        >
          <div className={styles.image}>
            <img src={dummyImage} alt="image" />
          </div>
          <form className={styles.contentWrap}>
            {visibleQuestionIndex > -1 && (
              <Navigation
                setActiveNext={setActiveNext}
                activeNext={activeNext}
                dataLength={craftQuestions.length}
                activeIndex={visibleQuestionIndex}
                onNext={() => setVisibleQuestionIndex(visibleQuestionIndex + 1)}
                onBack={() => setVisibleQuestionIndex(visibleQuestionIndex - 1)}
              />
            )}
            <DisplayCard
              isVisible={visibleQuestionIndex === -1}
              onClick={() => setVisibleQuestionIndex(visibleQuestionIndex + 1)}
            />

            {craftQuestions.map((question, index) => {
              return (
                <QuestionCard
                  formData={formData}
                  type={index === 4 ? 'checkbox' : 'radio'}
                  isVisible={visibleQuestionIndex === index}
                  key={index}
                  isDisabled={isCheckboxLimitReached}
                  data={question}
                  selectedCheckboxes={selectedCheckboxes}
                  onChange={(data) => {
                    handleOnchange(
                      question,
                      data,
                      index === 4 ? 'checkbox' : 'radio'
                    );
                  }}
                />
              );
            })}
            <QuestionCardForm
              isVisible={visibleQuestionIndex === craftQuestions.length}
              formData={formData}
            />

            {/* <DisplayCard
              ctaText="Itenary sent"
              isImageVisbile={false}
              heading="Great! You will receive your personalised trip option to your inbox"
              subHeading="~ we might take couple of hours"
            /> */}
          </form>
        </div>
      </Section>
      <div className={styles.bottomSection}>
        <div className={styles.bottomImage}>
          <ProgressBar totalCount={7} activeIndex={visibleQuestionIndex ?? 1} />
        </div>
      </div>
    </motion.div>
  );
};

export default CraftTrip;
