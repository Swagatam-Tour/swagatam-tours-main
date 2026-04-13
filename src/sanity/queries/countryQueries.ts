// src/sanity/queries/countryQueries.ts
export const fetchAllCountryDetails = `*[_type == "country"] {
    title,
    states[]->{
      title,
      tours[]->{
        title,
        holidayType[]->{
          title
        }
      }
    }
  }`;

export const fetchCountryByName = `*[_type == "country" && slug.current == $slug] {
    title,
    "slug": slug.current,
    states[]->{
      _id,
      title,
      image,
      description,
      topView,
      tag,
      "countrySlug": country->slug.current,
      "slug": slug.current,
      tours[]->{
        title,
        "slug": slug.current,
        "countrySlug": state->country->slug.current,
        category,
        holidayType[]->{
          title
        },
        featured,
        thumbnail,
        tourTag
      },
      region
    },
    featuredTours[]->{
      title,
      "slug": slug.current,
      featured,
      "countrySlug": state->country->slug.current,
      thumbnail,
      description,
      tourTag
    },
    exclusivePackages[]->{
      title,
      "slug": slug.current,
      "countrySlug": state->country->slug.current,
      featured,
      thumbnail,
      description,
      tourTag
    },
    governmentTourPackages[]->{
      title,
      "slug": slug.current,
      "countrySlug": state->country->slug.current,
      featured,
      thumbnail,
      description,
      tourTag
    },
    magicImage,
    magicImageGallery,
    pdfFile,
    swagatamSection,
    magicImageGalleryHeading,
    secondBannerHeading,
    thirdBannerHeading,
    seventhBannerHeading
  }`;

export const fetchCountryList = `*[_type == "country"]{
   _id,
   title,
   "slug": slug.current,
   description,
   image,
   order,
   allListedtours[]->{
    _id,
    title,
    thumbnail,
    "slug": slug.current,
  },
   states[]->{
     _id,
     title,
     image,
     "slug": slug.current,
     tours[]->{
      _id,
      title,
      thumbnail,
      "slug": slug.current,
      }
   }
 } | order(order asc)`;

export const fetchStatesinCountryList = `*[_type == "country" && slug.current==$slug  ] {
  title,
  "slug" : slug.current,
"states": states[]->{
    title,
    image,
    description,
    "slug" : slug.current,
  }
}`;
