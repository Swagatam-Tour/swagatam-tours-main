import clsx from 'clsx';
import Star from '../../../../assets/icons/Star';
import Button from '../../Button/Button';
import Flex from '../../Flex/Flex';
import { H3, H5, H6, P } from '../../Text/Text';
import styles from './Form.module.scss';
import InputV2 from '../../Inputs/InputV2';
import QuerySent from './QuerySent/QuerySent';
import emailjs from '@emailjs/browser';
import { useEffect, useState } from 'react';
import DateRangePicker from '../../DateRangePicker/DateRangePicker';
import Minus from '../../../../assets/icons/Minus';
import Add from '../../../../assets/icons/Add';
import { toDoubleDigit } from '../../../../utils/number';
import PhoneInput from 'react-phone-input-2';
import 'react-phone-input-2/lib/style.css';
import { emailServiceID } from '../../../../constants/error';
import { contactTourTemplateID } from '../../../../constants/error';
import { emailPublicKey } from '../../../../constants/error';
import SelectSearch from '../../SelectSearch/SelectSearch';
import { capitalizeFirstLetter } from '../../../../utils/text';
import CraftSentQuery from './CraftSentQuery/CraftSentQuery';
import { useDispatch, useSelector } from 'react-redux';
import { RootState } from '../../../../store/store';
import { setIsFormSuccess } from '../../../../store/slices/successOfFormSlice';
import { CarftFormData } from '../../../../models/common.interface';
import { useGetCountryStates } from '../../../../hooks/countryAndState/useGetCountryStates';
import { setCraftSuccess } from '../../../../store/slices/successOfCraft';
import { setTourSuccess } from '../../../../store/slices/successOfTour';

interface Props {
  isHeadingVisibile?: boolean;
  className?: string;
  isTravelInfoVisible?: boolean;
  heading?: string;
  price?: number;
  tourPackage?: string;
  destination?: string;
  coupleClassName?: string;
  buttonClassName?: string;
  isDestionationsVisible?: boolean;
  submitLabel?: string;
  isSentQueryVisible?: boolean;
  templateID?: string;
  craftTripFormData?: CarftFormData[];
  isTourForm?: boolean;
  isCraftForm?: boolean;
  isContactForm?: boolean;
}
const Form: React.FC<Props> = ({
  isHeadingVisibile = true,
  className,
  isTravelInfoVisible = true,
  heading = 'Send a query',
  price = '',
  tourPackage = '',
  destination = '',
  coupleClassName,
  buttonClassName,
  isDestionationsVisible = true,
  submitLabel,
  // isSentQueryVisible = false,
  templateID = contactTourTemplateID,
  craftTripFormData = [],
  isTourForm,
  isCraftForm,
  isContactForm,
}) => {
  const formSuccess = useSelector((state: RootState) => state.isFormSuccess);
  const craftFormSuccess = useSelector(
    (state: RootState) => state.isSuccessCraft
  );
  const tourFormSuccess = useSelector(
    (state: RootState) => state.isSuccessTour
  );

  const disptach = useDispatch();
  const [isLoading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    firstName: '',
    email: '',
    phoneNumber: '',
    destination: '',
    travelDate: '',
    travellers: 1,
  });
  const { data: countriesStates, isLoading: isCountryStatesLoading } =
    useGetCountryStates();

  const [destinationOptions, setDestinationOptions] = useState<any>();
  const [hasPhoneContent, setHasPhoneContent] = useState<boolean>(false);

  const handleFocus = () => setHasPhoneContent(true);
  const handleBlur = () => setHasPhoneContent(!!formData.phoneNumber);

  const handleChange = (event: any) => {
    setFormData({
      ...formData,
      [event.target.name]: event.target.value,
    });
  };

  const handleDateChange = (range: string) => {
    setFormData({
      ...formData,
      travelDate: range,
    });
  };

  const handlePhoneNumber = (phoneNumber: string, code: any) => {
    setHasPhoneContent(!!phoneNumber);
    setFormData({
      ...formData,
      phoneNumber: `+${code.dialCode}${phoneNumber}`,
    });
  };

  const handleDestinationSelection = (value: any) => {
    setFormData({
      ...formData,
      destination: value.label,
    });
  };

  const sendEmail = () => {
    if (!formData.firstName || !formData.email) return;
    setLoading(true);
    const templateParams = {
      from_name: formData.firstName,
      email: formData.email,
      contactNumber: formData.phoneNumber,
      travelDuration: formData.travelDate,
      travellers: formData.travellers,
      price: '$' + price,
      tourPackage,
      destination:
        formData.destination.length > 0 ? formData.destination : destination,
      ...(templateID !== contactTourTemplateID
        ? craftTripFormData.reduce((acc, { label, value }) => {
            if (label && value !== undefined) {
              acc[label] = Array.isArray(value) ? value.join(', ') : value;
            }
            return acc;
          }, {} as Record<string, string | string[]>)
        : {}),
    };

    emailjs
      .send(emailServiceID, templateID, templateParams, {
        publicKey: emailPublicKey,
      })
      .then(
        (response) => {
          console.log('SUCCESS!', response.status, response.text);
          if (isCraftForm) {
            disptach(setCraftSuccess(true));
          } else if (isTourForm) {
            disptach(setTourSuccess(true));
          } else {
            disptach(setIsFormSuccess(true));
          }
          setLoading(false);
        },
        (err) => {
          console.log('FAILED...', err);
          setLoading(false);
        }
      );
  };

  useEffect(() => {
    if (!countriesStates) return;
    const tourOptions =
      countriesStates
        ?.flatMap((country) =>
          country?.allListedtours?.map((tour) => ({
            label: `${capitalizeFirstLetter(tour.title)}, ${country.title}`,
            value: `${capitalizeFirstLetter(tour.title)}, ${country.title}`,
          }))
        )
        .filter(Boolean) || [];

    const dropdownOptions =
      countriesStates
        ?.flatMap((country) =>
          country?.states
            ?.filter((state) => state && state.tours?.length)
            .flatMap((state) =>
              state.tours
                ?.filter((tour) => tour && tour.title && tour.slug)
                .map((tour) => ({
                  value: `${tour.slug}, ${country.title}`,
                  label: `${capitalizeFirstLetter(tour.title)}, ${
                    country.title
                  }`,
                }))
            )
        )
        .filter(Boolean) || [];

    const uniqueDropdownOptions = [
      ...new Map(dropdownOptions.map((item) => [item?.label, item])).values(),
    ];
    setDestinationOptions([...uniqueDropdownOptions, ...tourOptions]);
  }, [countriesStates]);

  if (!destinationOptions || isCountryStatesLoading) return;

  return (
    <form className={clsx(styles.form, className)}>
      {(formSuccess && !isCraftForm) ||
      (tourFormSuccess && !isCraftForm && !isContactForm) ? (
        <QuerySent />
      ) : craftFormSuccess && !isTourForm && !isContactForm ? (
        <CraftSentQuery
          heading="Great! You will receive your personalised trip option to your inbox"
          subHeading="~ we might take couple of hours"
          ctaText="Go back"
        />
      ) : (
        <>
          {isHeadingVisibile && (
            <Flex alignItems="center" gap="8px" className={styles.heading}>
              <hr />
              <H5 fontWeight="semibold">{heading}</H5>
              <Star className={styles.star} />
            </Flex>
          )}
          {price && (
            <div className={styles.priceWrap}>
              <P fontWeight="medium">Starting from</P>
              <div>
                <H3 fontWeight="bold">${price}</H3>
                <H6 fontWeight="medium">/person</H6>
              </div>
            </div>
          )}
          <Flex direction="column" className={styles.formWrapper} gap="20px">
            <div>
              <InputV2
                placeholder="First Name"
                name="firstName"
                value={formData.firstName}
                onChange={handleChange}
                isRequired
              />
            </div>
            <div>
              <InputV2
                placeholder="Email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                isRequired
              />
            </div>

            <Flex gap="20px" className={clsx(styles.couple, styles.number)}>
              <div className={styles.wrap}>
                <PhoneInput
                  onBlur={handleBlur}
                  onFocus={handleFocus}
                  placeholder=""
                  inputClass={styles.phoneInput}
                  country={'in'}
                  // value={formData.phoneNumber}
                  onChange={handlePhoneNumber}
                  disableCountryCode={true}
                />
                <span
                  className={clsx(
                    styles.span,
                    hasPhoneContent && styles.hasContent
                  )}
                >
                  Phone Number
                </span>
              </div>
            </Flex>
            {isDestionationsVisible && (
              <div className={styles.destinationSelect}>
                <SelectSearch
                  options={destinationOptions || []}
                  onChange={handleDestinationSelection}
                />
              </div>
            )}

            {isTravelInfoVisible && (
              <Flex
                gap="20px"
                className={clsx(
                  styles.couple,
                  coupleClassName,
                  styles.relative
                )}
              >
                <DateRangePicker handleDateChange={handleDateChange} />
                <div className={styles.labelWrap}>
                  <div className={styles.travellersWrap}>
                    <div
                      onClick={() =>
                        setFormData((prev) => {
                          if (prev.travellers > 1) {
                            return {
                              ...prev,
                              travellers: prev.travellers - 1,
                            };
                          } else {
                            return prev;
                          }
                        })
                      }
                    >
                      <div className={styles.minus}>
                        <Minus />
                      </div>
                    </div>
                    <span>{toDoubleDigit(formData.travellers)}</span>
                    <div
                      onClick={() =>
                        setFormData((prev) => {
                          return {
                            ...prev,
                            travellers: prev.travellers + 1,
                          };
                        })
                      }
                    >
                      <div className={styles.plus}>
                        <Add />
                      </div>
                    </div>
                  </div>
                  <span
                    className={clsx(styles.span, styles.hasContentTravelleres)}
                  >
                    Travellers
                  </span>
                </div>
              </Flex>
            )}
            <Flex
              justifyContent="center"
              alignItems="center"
              width={'100%'}
              className={styles.button}
            >
              <Button
                disabled={isLoading}
                onClick={sendEmail}
                className={buttonClassName}
              >
                {isLoading
                  ? 'Sending...'
                  : submitLabel
                  ? submitLabel
                  : 'Send query'}
              </Button>
            </Flex>
          </Flex>
        </>
      )}
    </form>
  );
};

export default Form;




