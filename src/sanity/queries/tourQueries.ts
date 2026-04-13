// src/sanity/queries/tourQueries.ts
export const fetchTourByName = `*[_type == "tour" && slug.current == $slug] {
  title,
  "slug": slug.current,
  thumbnail,
  images,
  description,
  featured,
  state->{
    _id,
    title,
    country->{
      title
    }
  },
  holidayType[]->{
    _id,
    title,
    description,
    icon
  },
  tripDetails[]{
    duration,
    tripBudget,
    activities,
    transfers,
    hotels,
    highlights,
    itineary[]{
      description,
      stayDetail,
      activityDetail
    },
    "facilities": facility[]->{
      title,
      "slug" : slug.current,
      description,
      icon
    }
  },
  reviewsCount,
  tourTag,
  tourRating,
  inclusions,
  exclusions,
  thingsToKnow
}`;

export const fetchAllTours = `*[_type == "tour"] {
    title,
    state->{
      title
    },
    "slug" : slug.current,
    holidayType[]->{
      title
    }  
}`;

export const fetchToursByHolidayTypeByName = `*[
  _type == "tour" && 
  $slug in holidayType[]->slug.current  
]{
    title,
    "slug": slug.current,
    thumbnail,
    description,
    featured,
    tourTag,
    "state": state->title,
    "country": state->country->title,
    "countrySlug": state->country->slug.current,
    holidayType[]->{
        title,
      "slug": slug.current,
        displayImage,
        tag
      },    
    tripDetails[]{
      tripBudget,
      duration
    },
    tourRating,
    trustPilotReviews[]->{
      _id,
      review,
      rating,
      details,
      bannerImage,
      images
    }
}`;
