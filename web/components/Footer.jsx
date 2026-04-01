export default function Footer() {
  return (
    <footer className="bg-gray-50 border-t mt-12">
      <div className="container mx-auto px-4 py-6 text-sm text-gray-600">
        <div>© {new Date().getFullYear()} Peter Hsu — Private Practice</div>
        <div className="mt-2">Phone: (replace) · Email: (replace)</div>
      </div>
    </footer>
  )
}
