import Header from '../../components/Header'
import Footer from '../../components/Footer'
import Link from 'next/link'

export default function ConditionPage({ condition }) {
  if (!condition) return <div>Not found</div>
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1 container mx-auto px-4 py-12">
        <h1 className="text-3xl font-bold mb-4">{condition.title}</h1>
        <p className="mb-4">{condition.summary}</p>
        <section>
          <h2 className="text-2xl font-semibold">Symptoms</h2>
          <p>{condition.symptoms}</p>
        </section>
        <section className="mt-6">
          <h2 className="text-2xl font-semibold">Therapy Approach</h2>
          <p>{condition.approach}</p>
        </section>
        <div className="mt-6">
          <Link href="/contact"><a className="px-4 py-2 bg-blue-600 text-white rounded">Contact / Book</a></Link>
        </div>
      </main>
      <Footer />
    </div>
  )
}

export async function getStaticPaths() {
  // Minimal placeholder; real slugs come from CMS
  const slugs = ['anxiety','depression','trauma','relationships']
  return {
    paths: slugs.map(s => ({ params: { slug: s } })),
    fallback: false
  }
}

export async function getStaticProps({ params }) {
  // Placeholder data until CMS is wired
  const data = {
    anxiety: {
      title: 'Anxiety',
      summary: 'Anxiety description placeholder.',
      symptoms: 'Worry, restlessness, physical symptoms.',
      approach: 'CBT, mindfulness, skills-based interventions.'
    },
    depression: {
      title: 'Depression',
      summary: 'Depression description placeholder.',
      symptoms: 'Low mood, anhedonia, fatigue.',
      approach: 'Behavioral activation, CBT, interpersonal therapy.'
    },
    trauma: {
      title: 'Trauma / PTSD',
      summary: 'Trauma-focused care description.',
      symptoms: 'Intrusive memories, hypervigilance.',
      approach: 'Trauma-informed CBT, stabilization, EMDR as appropriate.'
    },
    relationships: {
      title: 'Relationships',
      summary: 'Couples and relationship work.',
      symptoms: 'Communication breakdown, conflicts.',
      approach: 'Emotion-focused and systems approaches.'
    }
  }

  return { props: { condition: data[params.slug] || null } }
}
