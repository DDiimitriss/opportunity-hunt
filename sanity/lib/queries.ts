import { client } from './client'

export async function getOpportunities() {
  return client.fetch(`
    *[_type == "opportunity" && published == true] | order(_createdAt desc) {
      _id,
      title,
      "slug": slug.current,
      category,
      description,
      metric,
      mainImage,
      _createdAt
    }
  `)
}

export async function getOpportunityBySlug(slug: string) {
  return client.fetch(
    `
    *[_type == "opportunity" && slug.current == $slug && published == true][0] {
      _id,
      title,
      "slug": slug.current,
      category,
      description,
      metric,
      mainImage,
      _createdAt
    }
  `,
    { slug }
  )
}

export async function getAllOpportunitySlugs() {
  return client.fetch(`
    *[_type == "opportunity" && published == true && defined(slug.current)] {
      "slug": slug.current
    }
  `)
}
