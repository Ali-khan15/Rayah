import type { MetadataRoute } from 'next'

export default function sitemap(): MetadataRoute.Sitemap {
  const base = 'https://shiaconnect.ca'
  const lastModified = new Date()

  return [
    { url: base, lastModified, changeFrequency: 'daily', priority: 1 },
    { url: `${base}/events`, lastModified, changeFrequency: 'daily', priority: 0.9 },
    { url: `${base}/businesses`, lastModified, changeFrequency: 'weekly', priority: 0.8 },
    { url: `${base}/niyaz`, lastModified, changeFrequency: 'weekly', priority: 0.8 },
    { url: `${base}/centers`, lastModified, changeFrequency: 'weekly', priority: 0.8 },
    { url: `${base}/scholars`, lastModified, changeFrequency: 'weekly', priority: 0.7 },
    { url: `${base}/about`, lastModified, changeFrequency: 'monthly', priority: 0.5 },
    { url: `${base}/contact`, lastModified, changeFrequency: 'monthly', priority: 0.5 },
  ]
}
