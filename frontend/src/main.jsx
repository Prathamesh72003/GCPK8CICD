import React from 'react'
import { createRoot } from 'react-dom/client'
import { ApolloClient, InMemoryCache, ApolloProvider, HttpLink } from '@apollo/client'
import App from './App'

const uri = import.meta.env.VITE_GRAPHQL_ENDPOINT || 'http://localhost:8080/graphql'
const client = new ApolloClient({
  link: new HttpLink({ uri }),
  cache: new InMemoryCache()
})

createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <ApolloProvider client={client}>
      <App />
    </ApolloProvider>
  </React.StrictMode>
)
