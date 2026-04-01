export default {
  name: 'condition',
  title: 'Condition',
  type: 'document',
  fields: [
    { name: 'title', title: 'Title', type: 'string', validation: Rule => Rule.required() },
    { name: 'slug', title: 'Slug', type: 'slug', options: { source: 'title', maxLength: 96 }, validation: Rule => Rule.required() },
    { name: 'summary', title: 'Short summary', type: 'text' },
    { name: 'symptoms', title: 'Symptoms', type: 'text' },
    { name: 'approach', title: 'Therapy approach', type: 'text' },
    { name: 'expectedTimeline', title: 'Expected timeline / outcomes', type: 'text' },
    { name: 'relatedResources', title: 'Related resources', type: 'array', of: [{ type: 'url' }] }
  ],
  preview: { select: { title: 'title', subtitle: 'summary' } }
}
export default {
  name: 'condition',
  title: 'Condition',
  type: 'document',
  fields: [
    { name: 'title', title: 'Title', type: 'string', validation: Rule => Rule.required() },
    { name: 'slug', title: 'Slug', type: 'slug', options: { source: 'title', maxLength: 96 }, validation: Rule => Rule.required() },
    { name: 'summary', title: 'Short summary', type: 'text' },
    { name: 'symptoms', title: 'Symptoms', type: 'text' },
    { name: 'approach', title: 'Therapy approach', type: 'text' },
    { name: 'expectedTimeline', title: 'Expected timeline / outcomes', type: 'text' },
    { name: 'relatedResources', title: 'Related resources', type: 'array', of: [{ type: 'url' }] }
  ],
  preview: { select: { title: 'title', subtitle: 'summary' } }
}
