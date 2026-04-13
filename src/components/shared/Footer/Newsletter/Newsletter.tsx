import { useState } from 'react';
import styles from './Newsletter.module.scss';
import { H5 } from '../../Text/Text';
import Button from '../../Button/Button';
import TrendDown from '../../../../assets/icons/TrendDown';
import InputV1 from '../../Inputs/InputV1';
import emailjs from '@emailjs/browser';
import { emailServiceID } from '../../../../constants/error';
import { contactTourTemplateID } from '../../../../constants/error';
import { emailPublicKey } from '../../../../constants/error';
import clsx from 'clsx';

const Newsletter = () => {
  const [isLoading, setLoading] = useState(false);
  const [isSuccess, setIsSuccess] = useState<boolean>(false);

  const validateEmail = (email: string) => {
    const regex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
    return regex.test(email);
  };

  const [email, setEmail] = useState<string>('');
  const sendEmail = () => {
    const templateParams = {
      from_name: email,
      email: email,
      travelDuration: 'Subscribe NewsLetter',
      travellers:
        'Subscribe NewsLetter: Reach out to the Client with News Letter',
    };

    if (validateEmail(email)) {
      setLoading(true);
      emailjs
        .send(emailServiceID, contactTourTemplateID, templateParams, {
          publicKey: emailPublicKey,
        })
        .then(
          (response) => {
            console.log('SUCCESS!', response.status, response.text);
            setLoading(false);
            setIsSuccess(true);
          },
          (err) => {
            console.log('FAILED...', err);
            setLoading(false);
            setIsSuccess(false);
          }
        );
    } else {
      console.log('Invalid email!');
      setIsSuccess(false);
    }
  };
  return (
    <div className={styles.newsletter}>
      <H5 className={styles.heading}>
        Sign up to our newsletter
        <br />
        to get travel inspirations
      </H5>
      <InputV1
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        placeholder="Email address..."
      />
      <div className={styles.buttonWrap}>
        <Button
          onClick={sendEmail}
          variant="outlined-white"
          className={clsx(
            styles.button,
            isLoading || (isSuccess && styles.activeState)
          )}
          disabled={isLoading || isSuccess}
        >
          {isLoading
            ? 'Subscribing...'
            : isSuccess
            ? 'Subscribed!'
            : 'Subscribe'}
          {isLoading ? <></> : isSuccess ? <></> : <TrendDown />}
        </Button>
      </div>
    </div>
  );
};

export default Newsletter;
