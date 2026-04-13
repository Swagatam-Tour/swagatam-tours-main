import styles from './TravelChecklist.module.scss';
import Flex from '../../Flex/Flex';
import { H6, Text } from '../../Text/Text';
import { ColorsEnum } from '../../../../enums/ColorsEnum';
import Section from '../../Section/Section';
import dummyImage from '../../../../assets/images/shapesBg.png';
import notSure from '../../../../assets/images/3.jpg';

import clsx from 'clsx';
import LinkButton from '../../LinkButton/LinkButton';
import InputV2 from '../../Inputs/InputV2';
import { Image } from '../../../../sanity/types/common';
import { getFileUrl } from '../../../../sanity/helper';
import { useState } from 'react';
import emailjs from '@emailjs/browser';
import {
  emailServiceID,
  contactTourTemplateID,
  emailPublicKey,
} from '../../../../constants/error';
import RevealContainerAnimation from '../AnimationConatiners/RevealContainerAnimation';

const TravelChecklist = ({
  // pageName,
  data,
}: {
  pageName: string;
  data: Image;
}) => {
  const [email, setEmail] = useState('');
  const [isLoading, setLoading] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const handleEmailChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setEmail(event.target.value);
  };

  const sendChecklistMail = async () => {
    console.log('onClick', getFileUrl(data), email);
    setLoading(true);
    const templateParams = {
      from_name: email,
      contactNumber: getFileUrl(data),
    };

    try {
      const response = await emailjs.send(
        emailServiceID,
        contactTourTemplateID,
        templateParams,
        emailPublicKey
      );
      console.log('Email sent successfully!', response);
      setLoading(false);
      setIsSuccess(true);
    } catch (error) {
      console.log('Error occurred: ' + error);
      setLoading(false);
      setIsSuccess(false);
    }
  };

  return (
    <RevealContainerAnimation>
      <Section className={styles.travelChecklist}>
        <Flex
          justifyContent="space-between"
          gap="16px"
          className={styles.innerWrap}
        >
          <Flex className={styles.left} direction="column">
            <div className={clsx(styles.image, styles.mobileImage)}>
              <div>
                <img src={notSure} alt="image" />
              </div>
            </div>
            <Flex direction="column" gap="18px" className={styles.top}>
              <Text
                fontSize={54}
                fontWeight="medium"
                className={styles.heading}
              >
                Get a Free Travel Checklist
              </Text>
              <Flex direction="column" gap="20px" className={styles.links}>
                <H6 color={ColorsEnum.Neutral900} fontWeight="medium">
                  Get a detailed, customized travel checklist for a seamless
                  journey. Delivered to you within 24 hours for stress-free
                  planning.
                </H6>
              </Flex>
            </Flex>

            <Flex direction="column" gap="32px" className={styles.bottom}>
              {!isSuccess && (
                <InputV2
                  className={styles.input}
                  name="email"
                  placeholder="Email"
                  value={email}
                  onChange={handleEmailChange}
                />
              )}
              <LinkButton
                variant="outlined-black"
                className={styles.button}
                onClick={isLoading || isSuccess ? undefined : sendChecklistMail}
                isLoading={isLoading}
                isSuccess={isSuccess}
              >
                {isLoading
                  ? 'Sending query...'
                  : isSuccess
                  ? 'Query sent!'
                  : 'Get checklist'}
              </LinkButton>
            </Flex>
          </Flex>
          <div className={clsx(styles.image, styles.deskImage)}>
            <img className={styles.shapebg} src={dummyImage} alt="bg" />

            <div>
              <img src={notSure} alt="image" />
            </div>
          </div>
        </Flex>
      </Section>
    </RevealContainerAnimation>
  );
};

export default TravelChecklist;
