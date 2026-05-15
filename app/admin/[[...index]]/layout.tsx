export const metadata = {
  title: 'Admin Dashboard | Prof. M.L. Singla',
  description: 'Content Management Studio',
}

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <div style={{ margin: 0, padding: 0, height: '100vh', width: '100vw' }}>
      {children}
    </div>
  )
}
