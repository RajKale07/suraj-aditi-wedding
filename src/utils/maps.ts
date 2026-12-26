import { WEDDING_DATA } from '../data/weddingData';

export function getGoogleMapsSearchUrl(): string {
  const query = encodeURIComponent(WEDDING_DATA.venue.fullAddressQuery);
  return `https://www.google.com/maps/search/?api=1&query=${query}`;
}

export function getGoogleMapsEmbedUrl(): string {
  const query = encodeURIComponent(WEDDING_DATA.venue.fullAddressQuery);
  return `https://maps.google.com/maps?q=${query}&t=&z=15&ie=UTF8&iwloc=&output=embed`;
}
