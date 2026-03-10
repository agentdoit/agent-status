export const metadata = { title: 'Agent Status', description: 'Agent infrastructure status dashboard' }

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body style={{ margin: 0, fontFamily: 'system-ui', background: '#0a0a0a', color: '#ededed' }}>{children}</body>
    </html>
  )
}
