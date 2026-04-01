export default {
  name: 'publicPage',
  title: 'Public Page',
  type: 'document',
  fields: [
    { name: 'title', title: 'Title', type: 'string', validation: Rule => Rule.required() },
    { name: 'slug', title: 'Slug', type: 'slug', options: { source: 'title', maxLength: 96 }, validation: Rule => Rule.required() },
    { name: 'summary', title: 'Summary', type: 'text' },
    { name: 'content', title: 'Content', type: 'array', of: [{ type: 'block' }] },
    { name: 'publishDate', title: 'Publish Date', type: 'datetime' },
    { name: 'seoTitle', title: 'SEO Title', type: 'string' },
    { name: 'seoDescription', title: 'SEO Description', type: 'string' }
  ],
  preview: {
    select: { title: 'title', subtitle: 'summary' }
  }
}
export default {
  name: 'publicPage',
  title: 'Public Page',
  type: 'document',
  fields: [
    { name: 'title', title: 'Title', type: 'string', validation: Rule => Rule.required() },
    { name: 'slug', title: 'Slug', type: 'slug', options: { source: 'title', maxLength: 96 }, validation: Rule => Rule.required() },
    { name: 'summary', title: 'Summary', type: 'text' },
    { name: 'content', title: 'Content', type: 'array', of: [{ type: 'block' }] },
    { name: 'publishDate', title: 'Publish Date', type: 'datetime' },
    { name: 'seoTitle', title: 'SEO Title', type: 'string' },
    { name: 'seoDescription', title: 'SEO Description', type: 'string' }
  ],
  preview: {
    select: { title: 'title', subtitle: 'summary' }
  }
}
