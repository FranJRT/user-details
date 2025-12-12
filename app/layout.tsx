import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Detalles de Usuarios y Distribución por Rol',
  description: 'Dashboard que muestra una tabla con información relevante de los usuarios, incluyendo su rol y si son administradores, junto con una gráfica que representa la cantidad de usuarios por cada rol.',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="es">
      <body>{children}</body>
    </html>
  )
}
