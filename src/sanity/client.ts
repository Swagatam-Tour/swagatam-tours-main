// src/sanity/client.ts
import createClient from '@sanity/client';

export const client = createClient({
  projectId: 'rngvyus8',
  dataset: 'production',
  apiVersion: '2024-01-01',
  useCdn: true,
});
