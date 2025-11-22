import './globals.css'
export const metadata = {
  title: 'Ajitvir Singh — Portfolio',
  description: 'Oracle DBA & Quant Strategy Developer'
}
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
