import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import Navbar from '../components/Navbar'
import { apiLogin } from '../api'
import { useAuth } from '../context/AuthContext'

const bgPattern = `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23C8922A' fill-opacity='1'%3E%3Cpath d='M30 30 L35 20 L40 30 L35 40 Z M20 30 L25 20 L30 30 L25 40 Z M40 30 L45 20 L50 30 L45 40 Z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`

export default function Login() {
  const navigate = useNavigate()
  const { login } = useAuth()
  const [email, setEmail]       = useState('')
  const [password, setPassword] = useState('')
  const [error, setError]       = useState('')
  const [success, setSuccess]   = useState(false)
  const [loading, setLoading]   = useState(false)

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    setSuccess(false)
    setLoading(true)

    try {
      const data = await apiLogin({ email, password })
      login(data.access_token, data.user)
      setSuccess(true)
      setTimeout(() => navigate('/'), 1500)
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  return (
    <>
      <Navbar />
      <main className="min-h-screen flex items-center justify-center relative px-5 pt-28 pb-10 bg-cream">
        <div className="absolute inset-0 opacity-[0.04] z-0" style={{ backgroundImage: bgPattern }} />

        <div className="relative z-10 bg-white w-full max-w-[440px] rounded-3xl p-10 shadow-[0_20px_60px_rgba(45,74,47,0.08)] border border-gold/10">
          <div className="text-center mb-8">
            <h1 className="font-playfair text-[28px] font-bold text-earth mb-2">Welcome Back</h1>
            <p className="text-[14px] text-text-muted">Log in to access your handcrafted treasures</p>
          </div>

          {error && (
            <div className="text-[13px] text-red-600 bg-red-50 border border-red-200 rounded-xl px-4 py-3 text-center mb-5">{error}</div>
          )}
          {success && (
            <div className="text-[13px] text-green-700 bg-green-50 border border-green-200 rounded-xl px-4 py-3 text-center mb-5">
              Login successful! Redirecting...
            </div>
          )}

          <form onSubmit={handleSubmit} className="flex flex-col gap-5">
            <div>
              <label className="block text-[13px] font-semibold text-text-mid mb-2">Email Address</label>
              <input
                type="email" value={email} onChange={e => setEmail(e.target.value)}
                placeholder="you@example.com" required
                className="w-full px-4 py-3 border border-gold/20 rounded-xl text-[14px] text-text-dark bg-cream focus:outline-none focus:border-saffron focus:bg-white focus:ring-2 focus:ring-saffron/10 transition-all"
              />
            </div>

            <div>
              <label className="block text-[13px] font-semibold text-text-mid mb-2">Password</label>
              <input
                type="password" value={password} onChange={e => setPassword(e.target.value)}
                placeholder="Enter your password" required
                className="w-full px-4 py-3 border border-gold/20 rounded-xl text-[14px] text-text-dark bg-cream focus:outline-none focus:border-saffron focus:bg-white focus:ring-2 focus:ring-saffron/10 transition-all"
              />
            </div>

            <div className="flex items-center justify-between">
              <label className="flex items-center gap-2 text-[13px] text-text-mid cursor-pointer">
                <input type="checkbox" className="accent-saffron" /> Remember me
              </label>
              <a href="#" className="text-[13px] text-saffron font-medium no-underline hover:underline">
                Forgot Password?
              </a>
            </div>

            <button
              type="submit" disabled={loading}
              className="w-full bg-saffron text-white py-3.5 rounded-xl text-[15px] font-semibold border-none cursor-pointer hover:bg-saffron-dark hover:-translate-y-0.5 hover:shadow-[0_8px_20px_rgba(224,123,57,0.2)] transition-all disabled:opacity-60 disabled:cursor-not-allowed"
            >
              {loading ? 'Logging in...' : 'Log In'}
            </button>

            <p className="text-center text-[14px] text-text-muted">
              Don't have an account?{' '}
              <Link to="/register" className="text-saffron font-semibold no-underline hover:underline">
                Create Account
              </Link>
            </p>
          </form>
        </div>
      </main>
    </>
  )
}
