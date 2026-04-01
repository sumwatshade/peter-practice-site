import Header from '../components/Header'
import Footer from '../components/Footer'
import ContactForm from '../components/ContactForm'

export default function Contact() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1 container mx-auto px-4 py-12">
        <h1 className="text-3xl font-bold mb-4">Contact / Book</h1>
        <p className="mb-4">To protect privacy, please avoid sending sensitive health details in this form.</p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div>
            <ContactForm />
          </div>
          <div>
            <h2 className="text-xl font-semibold mb-2">Book an appointment</h2>
            <p className="mb-4">Use the embedded scheduler below to view availability.</p>
            {/* Placeholder for embedded widget; replace with practitioner's widget snippet */}
            <div className="border p-4 rounded bg-gray-50">[Booking widget will appear here]</div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  )
}
