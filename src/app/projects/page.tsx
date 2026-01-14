export default function ProjectsPage() {
  return (
    <main className="min-h-screen bg-slate-100 dark:bg-slate-900 p-8">
      <h1 className="text-4xl font-bold text-center mb-10 text-slate-900 dark:text-white">
        My Projects
      </h1>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3 max-w-6xl mx-auto">
        
        {/* Project Card */}
        <div className="bg-white dark:bg-slate-800 rounded-xl shadow-md p-6 hover:shadow-xl transition">
          <h2 className="text-xl font-semibold mb-2">Portfolio Website</h2>
          <p className="text-slate-600 dark:text-slate-300">
            Personal portfolio built with Next.js & Tailwind CSS.
          </p>
        </div>

        <div className="bg-white dark:bg-slate-800 rounded-xl shadow-md p-6 hover:shadow-xl transition">
          <h2 className="text-xl font-semibold mb-2">E-Commerce UI</h2>
          <p className="text-slate-600 dark:text-slate-300">
            Responsive shopping UI with modern design.
          </p>
        </div>

        <div className="bg-white dark:bg-slate-800 rounded-xl shadow-md p-6 hover:shadow-xl transition">
          <h2 className="text-xl font-semibold mb-2">Dashboard App</h2>
          <p className="text-slate-600 dark:text-slate-300">
            Admin dashboard with charts and analytics.
          </p>
        </div>

      </div>
    </main>
  )
}
