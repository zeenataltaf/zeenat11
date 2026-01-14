export default function ContactPage() {
  return (
    <main className="min-h-screen flex items-center justify-center bg-slate-100 dark:bg-slate-900 p-6">
      <div className="max-w-xl w-full bg-white dark:bg-slate-800 rounded-xl shadow-lg p-8 space-y-4">
        <h1 className="text-3xl font-bold text-slate-900 dark:text-white">
          Contact Me
        </h1>

        <p className="text-slate-600 dark:text-slate-300">
          Feel free to reach out for collaborations or opportunities.
        </p>

        <div className="space-y-2">
          <p><strong>Email:</strong> zeenat@example.com</p>
          <p><strong>Phone:</strong> +92 300 0000000</p>
          <p><strong>LinkedIn:</strong> linkedin.com/in/zeenat</p>
        </div>
      </div>
    </main>
  )
}
