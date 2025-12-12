/** @type {import('next').NextConfig} */
const nextConfig = {
  // Configuración para producción
  output: 'standalone',

  // Variables de entorno públicas (accesibles en cliente)
  env: {
    NEXT_PUBLIC_APP_NAME: 'user-details',
  },
}

module.exports = nextConfig
