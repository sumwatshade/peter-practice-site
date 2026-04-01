import Header from '../components/Header'
import Footer from '../components/Footer'
import Link from 'next/link'

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1 container mx-auto px-4 py-12">
        <section className="text-center">
          <h1 className="text-4xl font-bold mb-4">Peter Hsu, Private Practice Therapist</h1>
          <p className="text-lg mb-6">Compassionate therapy for anxiety, depression, trauma, and relationships.</p>
          <div className="space-x-3">
            <Link href="/contact"><a className="px-6 py-3 bg-blue-600 text-white rounded">Contact / Book</a></Link>
            <Link href="/about"><a className="px-6 py-3 border rounded">Learn more</a></Link>
          </div>
        </section>

        <section className="mt-12">
          <h2 className="text-2xl font-semibold mb-4">Conditions I Treat</h2>
          <ul className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <li className="p-4 border rounded">Anxiety</li>
            <li className="p-4 border rounded">Depression</li>
            <li className="p-4 border rounded">Trauma / PTSD</li>
            <li className="p-4 border rounded">Relationships</li>
          </ul>
        </section>
      </main>
      <Footer />
    </div>
  )
}
