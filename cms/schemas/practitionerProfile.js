export default {
  name: 'practitionerProfile',
  title: 'Practitioner Profile',
  type: 'document',
  fields: [
    { name: 'name', title: 'Name', type: 'string', validation: Rule => Rule.required() },
    { name: 'title', title: 'Title', type: 'string' },
    { name: 'headshot', title: 'Headshot', type: 'image' },
    { name: 'bio', title: 'Short bio', type: 'text' },
    { name: 'approach', title: 'Therapeutic approach', type: 'text' },
    { name: 'sessionLogistics', title: 'Session logistics', type: 'text' },
    { name: 'feesSummary', title: 'Fees / Insurance Summary', type: 'text' },
    { name: 'contactInfo', title: 'Contact information', type: 'object', fields: [
      { name: 'phone', title: 'Phone', type: 'string' },
      { name: 'email', title: 'Email', type: 'string' },
      { name: 'bookingLink', title: 'External booking link', type: 'url' }
    ] }
  ]
}
export default {
  name: 'practitionerProfile',
  title: 'Practitioner Profile',
  type: 'document',
  fields: [
    { name: 'name', title: 'Name', type: 'string', validation: Rule => Rule.required() },
    { name: 'title', title: 'Title', type: 'string' },
    { name: 'headshot', title: 'Headshot', type: 'image' },
    { name: 'bio', title: 'Short bio', type: 'text' },
    { name: 'approach', title: 'Therapeutic approach', type: 'text' },
    { name: 'sessionLogistics', title: 'Session logistics', type: 'text' },
    { name: 'feesSummary', title: 'Fees / Insurance Summary', type: 'text' },
    { name: 'contactInfo', title: 'Contact information', type: 'object', fields: [
      { name: 'phone', title: 'Phone', type: 'string' },
      { name: 'email', title: 'Email', type: 'string' },
      { name: 'bookingLink', title: 'External booking link', type: 'url' }
    ] }
  ]
}
