import Link from 'next/link'

export default function Header() {
  return (
    <header className="bg-white border-b">
      <div className="container mx-auto px-4 py-4 flex items-center justify-between">
        <div className="text-lg font-semibold">Peter Hsu</div>
        <nav className="space-x-4">
          <Link href="/"><a>Home</a></Link>
          <Link href="/about"><a>About</a></Link>
          <Link href="/conditions"><a>Conditions</a></Link>
          <Link href="/contact"><a className="ml-2 px-3 py-1 bg-blue-600 text-white rounded">Contact</a></Link>
        </nav>
      </div>
    </header>
  )
}
