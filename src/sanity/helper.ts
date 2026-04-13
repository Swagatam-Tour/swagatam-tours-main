import { client } from './client';
import imageUrlBuilder from '@sanity/image-url';
import dummyImage from '../assets/images/banner.png';

export function getImageUrl(source: any): string {
  if (source === null || source === undefined) return dummyImage;
  const builder = imageUrlBuilder(client);

  return builder.image(source).url();
}

export function formatDate(dateString: string): string {
  const options: Intl.DateTimeFormatOptions = {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  };
  return new Date(dateString).toLocaleDateString(undefined, options);
}
export function getFileUrl(source: any): string | null {
  if (!source || !source.asset || !source.asset._ref) return null;

  const fileId = source?.asset._ref;
  const projectId = client.config().projectId;
  const dataset = client.config().dataset;

  return `https://cdn.sanity.io/files/${projectId}/${dataset}/${
    fileId.split('-')[1]
  }.${fileId.split('-')[2]}`;
}
