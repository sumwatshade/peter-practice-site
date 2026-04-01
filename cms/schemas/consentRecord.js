export default {
  name: 'consentRecord',
  title: 'Consent Record',
  type: 'document',
  fields: [
    { name: 'signerName', title: 'Signer Name', type: 'string' },
    { name: 'consentDate', title: 'Consent Date', type: 'datetime' },
    { name: 'consentText', title: 'Consent Text', type: 'text', description: 'Recorded consent statement or reference' },
    { name: 'allowedAttribution', title: 'Allowed Attribution', type: 'boolean' },
    { name: 'notes', title: 'Notes', type: 'text' }
  ],
  preview: { select: { title: 'signerName', subtitle: 'consentDate' } }
}
export default {
  name: 'consentRecord',
  title: 'Consent Record',
  type: 'document',
  fields: [
    { name: 'signerName', title: 'Signer Name', type: 'string' },
    { name: 'consentDate', title: 'Consent Date', type: 'datetime' },
    { name: 'consentText', title: 'Consent Text', type: 'text', description: 'Recorded consent statement or reference' },
    { name: 'allowedAttribution', title: 'Allowed Attribution', type: 'boolean' },
    { name: 'notes', title: 'Notes', type: 'text' }
  ],
  preview: { select: { title: 'signerName', subtitle: 'consentDate' } }
}
