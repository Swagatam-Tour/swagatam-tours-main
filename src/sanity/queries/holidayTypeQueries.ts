export const fetchHolidayTypeByName = `*[_type == "holidayType" && slug.current == $slug] {
  _id,
  _type,
  title,
  slug,
  description,
  displayImage,
  order,
  tag,
  featuredTours[] -> {
    _id,
    title,
    "slug": slug.current,
    holidayType[]->{
      title
    },
    featured,
    thumbnail,
    description,
    "countrySlug": state->country->slug.current,
  },
  firstBannerHeading,
  secondBannerHeading
}`;

export const fetchAllHolidayTypes = `*[_type == "holidayType"] {
    title,
    "slug" : slug.current,
    description,
    displayImage,
    order,
    tag,
    _id  
} | order(order asc)`;
