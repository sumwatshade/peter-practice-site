export default {
  name: 'testimonial',
  title: 'Testimonial',
  type: 'document',
  fields: [
    { name: 'text', title: 'Testimonial Text', type: 'text', validation: Rule => Rule.required() },
    { name: 'authorName', title: 'Author Name', type: 'string' },
    { name: 'attribution', title: 'Attribution', type: 'string' },
    { name: 'date', title: 'Date', type: 'date' },
    { name: 'anonymize', title: 'Anonymize', type: 'boolean', description: 'Hide author name when true' },
    { name: 'consent', title: 'Consent Record', type: 'reference', to: [{ type: 'consentRecord' }] }
  ],
  preview: { select: { title: 'authorName', subtitle: 'text' } }
}
export default {
  name: 'testimonial',
  title: 'Testimonial',
  type: 'document',
  fields: [
    { name: 'text', title: 'Testimonial Text', type: 'text', validation: Rule => Rule.required() },
    { name: 'authorName', title: 'Author Name', type: 'string' },
    { name: 'attribution', title: 'Attribution', type: 'string' },
    { name: 'date', title: 'Date', type: 'date' },
    { name: 'anonymize', title: 'Anonymize', type: 'boolean', description: 'Hide author name when true' },
    { name: 'consent', title: 'Consent Record', type: 'reference', to: [{ type: 'consentRecord' }] }
  ],
  preview: { select: { title: 'authorName', subtitle: 'text' } }
}
