import React, { useState } from 'react'
import { useAuth } from '../auth/AuthProvider'

export default function Register({ onNavigate }: { onNavigate: (to: string) => void }) {
  const { register } = useAuth()
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [year, setYear] = useState<'1' | '2' | '3' | '4'>('1')
  const [error, setError] = useState<string | null>(null)
  const [loading, setLoading] = useState(false)

  const submit = async (e?: React.FormEvent) => {
    e?.preventDefault()
    setError(null)
    setLoading(true)
    try {
      // Public registration always creates a `member` account; year is collected here
      await register({ name, email, password, year })
      onNavigate('/portal')
    } catch (err: any) {
      setError(err.message || 'Registration failed')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="auth-page">
      <div className="auth-card">
        <h2>Create account</h2>
        <p className="muted">Register a mock account for the portal.</p>
        <form onSubmit={submit} className="auth-form">
          <label>
            Full name
            <input value={name} onChange={(e) => setName(e.target.value)} required />
          </label>
          <label>
            College email
            <input value={email} onChange={(e) => setEmail(e.target.value)} type="email" required />
          </label>
          <label>
            Password
            <input value={password} onChange={(e) => setPassword(e.target.value)} type="password" minLength={6} required />
          </label>

          <label>
            Year
            <select value={year} onChange={(e) => setYear(e.target.value as any)}>
              <option value="1">1</option>
              <option value="2">2</option>
              <option value="3">3</option>
              <option value="4">4</option>
            </select>
          </label>

          {error && <div className="form-error">{error}</div>}

          <div className="auth-actions">
            <button className="btn primary" type="submit" disabled={loading}>{loading ? 'Creating...' : 'Register'}</button>
            <div className="links">
              <a onClick={() => onNavigate('/login')}>Already have account? Sign in</a>
            </div>
          </div>
        </form>
      </div>
    </div>
  )
}
