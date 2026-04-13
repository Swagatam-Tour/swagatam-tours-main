export const fetchStateDetails = `*[_type == "state" && slug.current == $slug] {
  title,
  description,
  "slug": slug.current,
  image,
  galleryImages,
  "country": country->title,
  "countrySlug": country->slug.current,
  category,
  "featuredTours": featuredTours[]->{
    title,
    description,
    "slug": slug.current,
    holidayType[]->{
      title
    },
    featured,
    thumbnail,
    tourTag
  },
"topVisit": topVisit[]->{
    title,
    description,
    "slug": slug.current,
    holidayType[]->{
      title
    },
    featured,
    thumbnail,
    tourTag
  },
  stateDetails,
  secondaBannerHeading,
  fourthBannerHeading,
  sixthBannerHeading
}
`;

export const fetchStateList = `*[_type == "state" ] {
    title,
    "slug" : slug.current  
}`;
