const trustPilotFields = `{
  _id,
  title,
  review,
  rating,
  details,
  bannerImage,
  images
}`;
const holidayTypReviews = `{
  trustPilotReviews[]->{
    _id,
    title,
    review,
    rating,
    details,
    bannerImage,
    images,
    createdAt
  }
}`;
export const trustPilotQueries = `*[_type == "trustPilot" && featured==true] ${trustPilotFields}`;
export const trustPilotHolidayTypeQueries = `*[_type == "holidayType" && slug.current == $slug] ${holidayTypReviews}`;
export const trustPilotDestinationQueries = `*[_type == "country" && slug.current == $slug] ${holidayTypReviews}`;
export const trustPilotTourQueries = `*[_type == "tour" && slug.current == $slug] ${holidayTypReviews}`;
