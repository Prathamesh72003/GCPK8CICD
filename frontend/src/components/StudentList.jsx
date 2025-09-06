import React from 'react'
import { useQuery, gql } from '@apollo/client'

const STUDENTS = gql`
  query Students {
    students {
      id
      name
      email
    }
  }
`

export default function StudentList() {
  const { loading, error, data, refetch } = useQuery(STUDENTS)

  if (loading) return <p>Loading...</p>
  if (error) return <p>Error: {error.message}</p>

  return (
    <div>
      <button onClick={() => refetch()}>Refresh</button>
      <ul>
        {data.students.map(s => (
          <li key={s.id}>
            {s.name} — {s.email}
          </li>
        ))}
      </ul>
    </div>
  )
}
