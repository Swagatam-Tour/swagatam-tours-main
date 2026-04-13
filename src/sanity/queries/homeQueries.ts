export const fetchHomeDetails = `*[_type == "home"] {
    title,
    description,
    descriptiond,
    bannerImage,
    statistics,
    awards,
    clients,
    "slug" : slug.current,
}`;
