import Link from 'next/link'

export default function Header() {
  return (
    <header className="bg-white border-b">
      <div className="container mx-auto px-4 py-4 flex items-center justify-between">
        <div className="text-lg font-semibold">Peter Hsu</div>
        <nav className="space-x-4">
          <Link href="/">Home</Link>
          <Link href="/about">About</Link>
          <Link href="/conditions">Conditions</Link>
          <Link href="/contact" className="ml-2 px-3 py-1 bg-blue-600 text-white rounded">Contact</Link>
        </nav>
      </div>
    </header>
  )
}
