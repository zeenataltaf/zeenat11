import Link from "next/link"

export default function Navbar() {
  return (
    <nav className="w-full bg-white/80 dark:bg-slate-900/80 backdrop-blur border-b border-slate-200 dark:border-slate-700">
      <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
        
        {/* Logo / Name */}
        <Link
          href="/"
          className="text-xl font-bold text-slate-900 dark:text-white"
        >
          Zeenat BB
        </Link>

        {/* Links */}
        <div className="flex gap-6 text-slate-700 dark:text-slate-300">
          <Link
            href="/"
            className="hover:text-sky-500 transition"
          >
            Home
          </Link>

          <Link
            href="/projects"
            className="hover:text-sky-500 transition"
          >
            Projects
          </Link>

          <Link
            href="/contact"
            className="hover:text-sky-500 transition"
          >
            Contact
          </Link>
        </div>
      </div>
    </nav>
  )
}
