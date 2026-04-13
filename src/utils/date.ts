export const formatDateRange = (dateArray: any) => {
  if (!Array.isArray(dateArray) || dateArray.length !== 2) return '';

  // Convert each date string to a JavaScript Date object
  const [startDate, endDate] = dateArray.map((date) => new Date(date));

  // Format dates as 'MM/DD/YYYY' or 'YYYY-MM-DD'
  const formattedStart = startDate.toLocaleDateString('en-In');
  const formattedEnd = endDate.toLocaleDateString('en-In');

  return `${formattedStart} - ${formattedEnd}`;
};
