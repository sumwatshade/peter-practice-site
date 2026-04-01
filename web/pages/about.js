import Header from '../components/Header'
import Footer from '../components/Footer'

export default function About() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1 container mx-auto px-4 py-12">
        <h1 className="text-3xl font-bold mb-4">About Peter Hsu</h1>
        <p className="mb-4">Peter is a licensed therapist specializing in evidence-based approaches to anxiety, depression, and trauma.</p>
        <section>
          <h2 className="text-2xl font-semibold mt-6">Approach</h2>
          <p>Integrative, client-centered therapy focused on measurable progress and collaborative goals.</p>
        </section>

        <section>
          <h2 className="text-2xl font-semibold mt-6">Session Logistics</h2>
          <p>Sessions are 50 minutes. Fees and insurance details are listed here.</p>
        </section>
      </main>
      <Footer />
    </div>
  )
}
