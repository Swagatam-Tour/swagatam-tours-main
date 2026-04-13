import Bank from '../assets/icons/Bank';
import Beach from '../assets/icons/Beach';
import BlankCalendar from '../assets/icons/BlankCalendar';
import Calendar from '../assets/icons/Calendar';
import Couple from '../assets/icons/Couple';
import CreditCard from '../assets/icons/CreditCard';
import Diamond from '../assets/icons/Diamond';
import FamilyTour from '../assets/icons/FamilyTour';
import Flash from '../assets/icons/Flash';
import ForkPlate from '../assets/icons/ForkPlate';
import FriendsTour from '../assets/icons/FriendsTour';
import Helicopter from '../assets/icons/Helicopter';
import Moon from '../assets/icons/Moon';
import Mountains from '../assets/icons/Mountains';
import Piggy from '../assets/icons/Piggy';
import Safari from '../assets/icons/Safari';
import ShoppingBag from '../assets/icons/ShoppingBag';
import Snow from '../assets/icons/Snow';
import SoloTour from '../assets/icons/SoloTour';
import SunHaze from '../assets/icons/SunHaze';
import Tent from '../assets/icons/Tent';
import WineGlass from '../assets/icons/WineGlass';

export const craftQuestions = [
  {
    question: 'How do you like your holidays?',
    label: 'holidayPreference',
    options: [
      {
        label: 'Luxurious',
        value: 'Luxurious',
        icon: WineGlass,
      },
      {
        label: 'Adventurous',
        value: 'Adventurous',
        icon: Safari,
      },
      {
        label: 'Culturally driven',
        value: 'Culturally driven',
        icon: Bank,
      },
      {
        label: 'Relaxed',
        value: 'Relaxed',
        icon: Beach,
      },
    ],
    multiSelect: false,
  },
  {
    question: 'How many of you are travelling?',
    label: 'travellingWith',
    options: [
      {
        label: 'By myself',
        value: 'By myself',
        icon: SoloTour,
      },
      {
        label: 'With my family',
        value: 'With my family',
        icon: FamilyTour,
      },
      {
        label: 'Me and my partner',
        value: 'Me and my partner',
        icon: Couple,
      },
      {
        label: 'With friends',
        value: 'With friends',
        icon: FriendsTour,
      },
    ],
    multiSelect: false,
  },
  {
    question: 'How would you like the weather for this vacation?',
    label: 'weather',
    options: [
      {
        label: 'Easy breezy',
        value: 'Easy breezy',
        icon: SunHaze,
      },
      {
        label: 'Cold winds',
        value: 'Cold winds',
        icon: Mountains,
      },
      {
        label: 'Sunny, beach weather',
        value: 'Sunny, beach weather',
        icon: Beach,
      },
      {
        label: 'Snowy Winters',
        value: 'Snowy Winters',
        icon: Snow,
      },
    ],
    multiSelect: false,
  },
  {
    question: 'How long would you want this trip to be?',
    label: 'duration',
    options: [
      {
        label: 'A couple of days',
        value: 'A couple of days',
        icon: Flash,
      },
      {
        label: 'At least 1 week',
        value: 'At least 1 week',
        icon: BlankCalendar,
      },
      {
        label: 'About 15 days',
        value: 'About 15 days',
        icon: Moon,
      },
      {
        label: 'More than 15 days',
        value: 'More than 15 days',
        icon: Calendar,
      },
    ],
    multiSelect: false,
  },
  {
    question: 'What excites you the most on a trip?',
    label: 'tripActivities',
    options: [
      {
        label: 'Art & History',
        value: 'Art & History',
        icon: Bank,
      },
      {
        label: 'Adventures outside',
        value: 'Adventures outside',
        icon: Mountains,
      },
      {
        label: 'Food, food, and more local food',
        value: 'Food, food, and more local food',
        icon: ForkPlate,
      },
      {
        label: 'Walking around town',
        value: 'Walking around town',
        icon: ShoppingBag,
      },
      {
        label: 'Shopping locally',
        value: 'Shopping locally',
        icon: Beach,
      },
      {
        label: 'Festivals & Events',
        value: 'Festivals and events',
        icon: Tent,
      },
    ],
    multiSelect: true,
  },
  {
    question: 'Choose a budget for this trip:',
    label: 'budget',
    options: [
      {
        label: 'Budget - $2,500 - $3,000',
        value: 'Budget - $2,500 - $3,000',
        icon: Piggy,
      },
      {
        label: 'Mid - $5,000 - $10,000',
        value: 'Mid - $5,000 - $10,000',
        icon: CreditCard,
      },
      {
        label: 'Luxury - $10,000 - $15,000',
        value: 'Luxury - $10,000 - $15,000',
        icon: Diamond,
      },
      {
        label: 'As much as it needs - $15,000+',
        value: 'As much as it needs - $15,000+',
        icon: Helicopter,
      },
    ],
    multiSelect: false,
  },
];
