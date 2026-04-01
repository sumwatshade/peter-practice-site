export default function ContactForm() {
  return (
    <form name="contact" method="POST" data-netlify="true" className="space-y-4">
      <input type="hidden" name="form-name" value="contact" />
      <div>
        <label className="block text-sm">Name</label>
        <input name="name" required className="w-full border px-3 py-2 rounded" />
      </div>
      <div>
        <label className="block text-sm">Email</label>
        <input name="email" type="email" required className="w-full border px-3 py-2 rounded" />
      </div>
      <div>
        <label className="block text-sm">Phone (optional)</label>
        <input name="phone" className="w-full border px-3 py-2 rounded" />
      </div>
      <div>
        <label className="block text-sm">Message</label>
        <textarea name="message" rows="4" className="w-full border px-3 py-2 rounded" />
      </div>
      <div>
        <button type="submit" className="px-4 py-2 bg-blue-600 text-white rounded">Send</button>
      </div>
    </form>
  )
}
