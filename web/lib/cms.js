// Minimal Sanity fetch helper (placeholder)
export async function fetchSanity(query) {
  const projectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID;
  const dataset = process.env.NEXT_PUBLIC_SANITY_DATASET || 'production';

  if (!projectId) {
    throw new Error('Missing NEXT_PUBLIC_SANITY_PROJECT_ID environment variable')
  }

  const url = `https://${projectId}.api.sanity.io/v2021-06-07/data/query/${dataset}?query=${encodeURIComponent(
    query
  )}`;

  const res = await fetch(url, { cache: 'no-store' });
  if (!res.ok) throw new Error(`Sanity fetch failed: ${res.status}`);
  const body = await res.json();
  return body.result || [];
}

export async function getPractitionerProfile() {
  const q = '*[_type == "practitionerProfile"][0]';
  const r = await fetchSanity(q);
  return r;
}

export async function getConditions() {
  const q = '*[_type == "condition"]{title,slug,summary}';
  return fetchSanity(q);
}
