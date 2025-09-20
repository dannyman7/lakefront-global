
import Link from 'next/link'

export default function Nav(){ 
  return (
    <header className="bg-white shadow-sm">
      <div className="container flex items-center justify-between py-4">
        <div className="flex items-center gap-3">
          <div className="text-2xl font-bold text-lake-blue">Lakefront<span className="text-lake-amber">.</span>Global</div>
          <nav className="hidden md:flex gap-4 text-sm text-gray-700">
            <Link href="/">Home</Link>
            <Link href="/blog">Blog</Link>
            <Link href="/portfolio">Portfolio</Link>
            <Link href="/advertise">Advertise</Link>
            <Link href="/about">About</Link>
          </nav>
        </div>
        <div className="flex items-center gap-2">
          <a href="#" className="text-sm px-3 py-1 border rounded">Login</a>
          <a href="/contact" className="text-sm px-4 py-2 bg-lake-blue text-white rounded">Contact</a>
        </div>
      </div>
    </header>
  )
}
