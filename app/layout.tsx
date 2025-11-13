import './globals.css'

export const metadata = {
  title: 'Migrated Next App',
  description: 'Project migrated from uploaded archive',
}

export default function RootLayout({ children }) {
  return (
    <html lang="ru">
      <body>{children}</body>
    </html>
  )
}
