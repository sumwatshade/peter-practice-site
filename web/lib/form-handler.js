// Minimal form helper to submit a form programmatically (Netlify-ready)
export async function submitContactForm(fields = {}) {
  const form = new FormData();
  form.append('form-name', 'contact');
  Object.entries(fields).forEach(([k, v]) => {
    if (v != null) form.append(k, v);
  });

  const res = await fetch('/', { method: 'POST', body: form });
  if (!res.ok) throw new Error('Form submission failed');
  return res;
}
