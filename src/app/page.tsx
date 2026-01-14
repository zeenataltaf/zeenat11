import Image from "next/image"
import Link from "next/link"

export default function HomePage() {
  return (
    <main className="min-h-screen flex items-center justify-center bg-gradient-to-br from-sky-100 to-indigo-200 dark:from-slate-900 dark:to-slate-800 p-6">
      <figure className="max-w-3xl bg-white dark:bg-slate-900 rounded-2xl shadow-xl overflow-hidden md:flex">
        
        {/* Image Section */}
        <div className="md:w-1/3 flex justify-center items-center p-6">
          <Image
            src="/zeenat1.jfif"
            alt="Profile Picture"
            width={200}
            height={200}
            className="rounded-full border-4 border-sky-400"
          />
        </div>

        {/* Content Section */}
        <div className="md:w-2/3 p-8 space-y-5 text-center md:text-left">
          <blockquote className="text-lg text-slate-700 dark:text-slate-300">
            “I build modern, scalable web applications using Next.js and
            Tailwind CSS, focusing on performance, clean UI, and great UX.”
          </blockquote>

          <figcaption>
            <h2 className="text-2xl font-bold text-slate-900 dark:text-white">
              Zeenat BB
            </h2>
            <p className="text-sky-500">Frontend Developer</p>
          </figcaption>

          {/* Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 pt-4">
            <Link
              href="/contact"
              className="px-6 py-2 rounded-lg bg-sky-500 text-white text-center hover:bg-sky-600 transition"
            >
              Contact Me
            </Link>

            <Link
              href="/projects"
              className="px-6 py-2 rounded-lg border border-sky-500 text-sky-500 text-center hover:bg-sky-500 hover:text-white transition"
            >
              View Projects
            </Link>
          </div>
        </div>
      </figure>
    </main>
  )
}
