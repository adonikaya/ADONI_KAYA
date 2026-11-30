import { MetadataRoute } from 'next';

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = 'https://adonikaya.github.io/ADONI_KAYA';

  return [
    {
      url: `${baseUrl}/`,
    },
    {
      url: `${baseUrl}/gallery/`,
    },
    {
      url: `${baseUrl}/quotes/`,
    },
    {
      url: `${baseUrl}/shradhanjali-maker/`,
    },
    {
      url: `${baseUrl}/besna-card-maker/`,
    },
    {
      url: `${baseUrl}/about/`,
    },
    {
      url: `${baseUrl}/privacy-policy/`,
    },
  ];
}
