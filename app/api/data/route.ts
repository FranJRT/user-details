import { NextResponse } from 'next/server'
import { query } from '@/lib/db'

// Campos que devuelve esta API
const FIELDS = ["role_id", "user_count", "first_name"]

export async function GET() {
  try {
    // Query SQL generada para este dashboard
    const sql = `SELECT role_id, COUNT(*) AS user_count, first_name
FROM user
GROUP BY role_id, first_name
ORDER BY first_name`

    const data = await query(sql)

    return NextResponse.json({
      data,
      metadata: {
        table: 'user',
        fields: FIELDS,
        count: Array.isArray(data) ? data.length : 0
      }
    })
  } catch (error) {
    console.error('Database error:', error)
    return NextResponse.json(
      { error: 'Error fetching data from database' },
      { status: 500 }
    )
  }
}
