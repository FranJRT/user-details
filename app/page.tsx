'use client'
import { useState, useEffect } from 'react'
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer
} from 'recharts'

export default function DashboardPage() {
  const [data, setData] = useState<Array<{
    role_id: string
    user_count: number
    first_name: string
  }>>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [roleDistribution, setRoleDistribution] = useState<Array<{
    role_id: string
    user_count: number
  }>>([])

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await fetch('/api/data')
        if (!response.ok) {
          throw new Error('Failed to fetch data')
        }
        const result = await response.json()
        setData(result.data)
        
        // Procesar datos para la gráfica de distribución por rol
        const distributionMap = new Map<string, number>()
        result.data.forEach((item: { role_id: string; user_count: number }) => {
          if (distributionMap.has(item.role_id)) {
            distributionMap.set(item.role_id, distributionMap.get(item.role_id)! + item.user_count)
          } else {
            distributionMap.set(item.role_id, item.user_count)
          }
        })
        
        const distributionData = Array.from(distributionMap.entries()).map(([role_id, user_count]) => ({
          role_id,
          user_count
        }))
        setRoleDistribution(distributionData)
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Unknown error')
      } finally {
        setLoading(false)
      }
    }

    fetchData()
  }, [])

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-gray-50">
        <div className="text-xl font-medium text-gray-700">Cargando datos...</div>
      </div>
    )
  }

  if (error) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-gray-50">
        <div className="text-xl font-medium text-red-600">Error: {error}</div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50 p-6 sm:p-8 lg:p-10">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-2xl font-bold text-gray-800 mb-2">Detalles de Usuarios y Distribución por Rol</h1>
        <p className="text-gray-600 mb-8">Dashboard que muestra una tabla con información relevante de los usuarios y una gráfica de distribución por rol.</p>

        {/* Gráfica de Distribución por Rol */}
        <div className="bg-white rounded-lg shadow p-6 mb-8">
          <h2 className="text-xl font-semibold text-gray-800 mb-4">Distribución de Usuarios por Rol</h2>
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart
                data={roleDistribution}
                margin={{ top: 20, right: 30, left: 20, bottom: 5 }}
              >
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="role_id" />
                <YAxis />
                <Tooltip />
                <Legend />
                <Bar dataKey="user_count" fill="#3b82f6" name="Cantidad de Usuarios" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Tabla de Usuarios */}
        <div className="bg-white rounded-lg shadow p-6">
          <h2 className="text-xl font-semibold text-gray-800 mb-4">Detalles de Usuarios</h2>
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Nombre</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Rol</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Cantidad de Usuarios</th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {data.map((user, index) => (
                  <tr key={index} className="hover:bg-gray-50">
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">{user.first_name}</td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{user.role_id}</td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{user.user_count}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  )
}