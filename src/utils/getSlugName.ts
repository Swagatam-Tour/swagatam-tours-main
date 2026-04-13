import { Country } from '../sanity/types/country';
import { HolidayType } from '../sanity/types/holidayType';
import { State } from '../sanity/types/state';
import { Tour } from '../sanity/types/tour';

export const getDestinationNameBySlug = (
  slug: string,
  countryStates?: Country[]
) => {
  if (!countryStates) {
    return '';
  }

  const country = countryStates.find((country) => country.slug === slug);
  return country?.title ? country?.title : '';
};

export const getStateNameBySlug = (slug: string, countryStates?: Country[]) => {
  if (!countryStates) {
    return '';
  }

  for (const country of countryStates) {
    if (country.states) {
      const state = country.states.find((state) => state.slug === slug);
      if (state) {
        return state.title;
      }
    }
  }
  return '';
};

export const getHolidayTypeNameBySlug = (
  slug: string,
  holidayTypes?: HolidayType[]
) => {
  if (!holidayTypes) {
    return '';
  }
  const holidayType = holidayTypes.find((type) => type.slug === slug);
  if (holidayType) {
    return holidayType.title;
  }
  return '';
};

export const getTourNameBySlug = (slug: string, countryStates?: Country[]) => {
  const selectedCountry = countryStates?.length ? countryStates[0] : null;

  if (!countryStates) {
    return '';
  }

  const selectedTour =
    selectedCountry?.slug === 'india'
      ? selectedCountry?.states
          ?.flatMap((state: State) => state.tours || [])
          .find((tour: Tour) => tour.slug === slug)
      : selectedCountry?.allListedtours?.find(
          (tour: Tour) => tour.slug === slug
        );

  if (selectedTour) {
    return selectedTour.title;
  }
  return '';
};
