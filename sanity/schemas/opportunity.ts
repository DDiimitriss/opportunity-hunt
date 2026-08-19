import {defineField, defineType} from 'sanity'

export const opportunity = defineType({
  name: 'opportunity',
  title: 'Opportunity',
  type: 'document',
  fields: [
    defineField({
      name: 'title',
      title: 'Opportunity Title',
      type: 'string',
      description: 'e.g., "Premium Olive Oil Distribution"',
    }),
    defineField({
      name: 'slug',
      title: 'Slug (web address)',
      type: 'slug',
      options: {
        source: 'title',
        maxLength: 96,
      },
      description: 'Click "Generate" to create the web address from the title.',
    }),
    defineField({
      name: 'category',
      title: 'Category',
      type: 'string',
      options: {
        list: [
          {title: 'B2B / F&B', value: 'B2B / F&B'},
          {title: 'Real Estate', value: 'Real Estate'},
          {title: 'Tech / SaaS', value: 'Tech / SaaS'},
          {title: 'Investment', value: 'Investment'},
          {title: 'Consulting', value: 'Consulting'},
        ],
      },
    }),
    defineField({
      name: 'description',
      title: 'Description',
      type: 'text',
      description: 'Brief description of the opportunity',
    }),
    defineField({
      name: 'metric',
      title: 'Key Metric',
      type: 'string',
      description: 'e.g., "Potential ROI: 22%" or "Est. Value: €1.2M"',
    }),
    defineField({
      name: 'mainImage',
      title: 'Main Image',
      type: 'image',
      options: {
        hotspot: true,
      },
    }),
    defineField({
      name: 'published',
      title: 'Published',
      type: 'boolean',
      description: 'Uncheck to hide from website',
      initialValue: true,
    }),
  ],
  preview: {
    select: {
      title: 'title',
      category: 'category',
    },
    prepare(selection) {
      return {
        title: selection.title,
        subtitle: selection.category,
      }
    },
  },
})
