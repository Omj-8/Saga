'use client'

import { useState } from 'react'

interface ApiResponse {
  data?: any
  error?: string
  status: 'success' | 'error' | 'loading' | 'idle'
}

export default function ApiTest() {
  const [response, setResponse] = useState<ApiResponse>({ status: 'idle' })

  const callApi = async (endpoint: string) => {
    setResponse({ status: 'loading' })
    
    try {
      const res = await fetch(`http://localhost:8080${endpoint}`)
      const data = await res.json()
      
      setResponse({
        status: 'success',
        data: data
      })
    } catch (error) {
      setResponse({
        status: 'error',
        error: error instanceof Error ? error.message : 'Unknown error'
      })
    }
  }

  const getStatusClass = () => {
    switch (response.status) {
      case 'success': return 'status status-success'
      case 'error': return 'status status-error'
      case 'loading': return 'status status-loading'
      default: return 'status'
    }
  }

  const getStatusText = () => {
    switch (response.status) {
      case 'success': return '✅ SUCCESS'
      case 'error': return '❌ ERROR'
      case 'loading': return '⏳ LOADING...'
      default: return '⚪ READY'
    }
  }

  return (
    <div className="api-test">
      <h2>🔗 API Test</h2>
      
      <div className="api-buttons">
        <button 
          className="btn"
          onClick={() => callApi('/health')}
          disabled={response.status === 'loading'}
        >
          Health Check
        </button>
        <button 
          className="btn"
          onClick={() => callApi('/api')}
          disabled={response.status === 'loading'}
        >
          API Endpoint
        </button>
      </div>

      <div className={getStatusClass()}>
        {getStatusText()}
      </div>

      <div className="response-box">
        {response.status === 'idle' && 'Click a button to test the API connection...'}
        {response.status === 'loading' && 'Calling API...'}
        {response.status === 'success' && JSON.stringify(response.data, null, 2)}
        {response.status === 'error' && `Error: ${response.error}`}
      </div>
    </div>
  )
}