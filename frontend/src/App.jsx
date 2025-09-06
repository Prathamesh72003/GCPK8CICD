import React from 'react'
import StudentList from './components/StudentList'
import AddStudent from './components/AddStudent'

export default function App() {
  return (
    <div style={{ maxWidth: 800, margin: '0 auto', padding: 20 }}>
      <h1>Students (GraphQL)</h1>
      <AddStudent />
      <StudentList />
    </div>
  )
}
