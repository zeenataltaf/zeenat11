import "./globals.css"
import Navbar from "@/components/Navbar"

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className="bg-slate-100 dark:bg-slate-950">
        <Navbar />
        {children}
      </body>
    </html>
  )
}
