import React, { useState } from 'react'
import { useMutation, gql } from '@apollo/client'

const CREATE_STUDENT = gql`
  mutation CreateStudent($name: String!, $email: String!) {
    createStudent(name: $name, email: $email) {
      id
      name
      email
    }
  }
`

export default function AddStudent() {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [createStudent, { loading, error }] = useMutation(CREATE_STUDENT, {
    onCompleted() {
      setName(''); setEmail('');
    },
    refetchQueries: ['Students']
  })

  return (
    <div style={{ marginBottom: 20 }}>
      <h3>Add Student</h3>
      <form onSubmit={e => {
        e.preventDefault()
        createStudent({ variables: { name, email } })
      }}>
        <input placeholder="Name" value={name} onChange={e => setName(e.target.value)} required />
        <input placeholder="Email" value={email} onChange={e => setEmail(e.target.value)} required />
        <button type="submit" disabled={loading}>{loading ? 'Saving...' : 'Save'}</button>
        {error && <p>Error: {error.message}</p>}
      </form>
    </div>
  )
}
