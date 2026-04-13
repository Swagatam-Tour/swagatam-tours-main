import { RoutesEnum } from '../../../enums/RouteEnums';

export const faqsData = [
  {
    question: 'Why should I choose Swagatam?',
    answer: {
      text: 'With over 38 years of experience, we lead the industry with our principles of excellence and personalisation. Driven by a deep passion for travel, our founders have created a brand with a global reach and a localised approach. To know more about us, ',
      link: { name: 'click here.', route: RoutesEnum.OURSTORY },
    },
  },
  {
    question: 'I have raised an inquiry, how long till I hear back?',
    answer: {
      text: 'We work from 9 AM to 9 PM IST. And, our team prides itself in having an average response time of 3 hours. Rest assured, your trip planning will be uninterrupted.',
    },
  },
  {
    question: 'Can I customise my trip?',
    answer: {
      text: 'No two souls travel the same way. And that’s the reason why we have a ‘Craft a Trip’ option for our travellers. We customise trips as per your needs, wants, and requirements. To know more, ',
      link: { name: 'get in touch with us.', route: RoutesEnum.CONTACT },
    },
  },
  {
    question: 'Are flight tickets included in the packages?',
    answer: {
      text: 'Typically not. However, if a requirement needs to be fulfilled, we are happy to take that over, for ease.',
    },
  },
  {
    question: 'Can I freeze the rates for the trip?',
    answer: {
      text: 'Sure, you can freeze the rates of your trip with a 25% advance. You can pay the remaining amount within 15 days to move the bookings forward.',
    },
  },
  {
    question: 'Is visa-fee included in international trips?',
    answer: {
      text: 'Yes, we do. Our services include end-to-end solutions so you can sit back and just wait for your vacation.',
    },
  },
  {
    question: 'What is your cancellation policy?',
    answer: {
      text: 'If you book a flexi plan with us, you can get up to 80% refund if you cancel more than 30 days before the travel. However, the cancellation specifics are dynamic and depend on the itinerary formed as well as the items included. Those will be specified at the time of your booking.',
    },
  },
];
