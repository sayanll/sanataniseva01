import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import Navbar from '../components/Navbar'
import { apiRegister } from '../api'

const bgPattern = `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23C8922A' fill-opacity='1'%3E%3Cpath d='M30 30 L35 20 L40 30 L35 40 Z M20 30 L25 20 L30 30 L25 40 Z M40 30 L45 20 L50 30 L45 40 Z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`

export default function Register() {
  const navigate = useNavigate()
  // Auto-login after register can be wired here via useAuth() when needed

  const [form, setForm] = useState({
    fullName: '', email: '', phone: '', password: '', confirmPassword: '',
  })
  const [error, setError]     = useState('')
  const [success, setSuccess] = useState(false)
  const [loading, setLoading] = useState(false)

  const handleChange = (e) =>
    setForm(prev => ({ ...prev, [e.target.name]: e.target.value }))

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')

    if (form.password.length < 6) { setError('Password must be at least 6 characters.'); return }
    if (form.password !== form.confirmPassword) { setError('Passwords do not match.'); return }

    setLoading(true)
    try {
      const data = await apiRegister({
        full_name: form.fullName,
        email:     form.email,
        phone:     form.phone || undefined,
        password:  form.password,
      })
      setSuccess(true)
      setTimeout(() => navigate('/login'), 1800)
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

        <div className="relative z-10 bg-white w-full max-w-[480px] rounded-3xl p-10 shadow-[0_20px_60px_rgba(45,74,47,0.08)] border border-gold/10">
          {/* Header */}
          <div className="text-center mb-8">
            <div className="inline-flex items-center justify-center w-14 h-14 bg-saffron/10 rounded-full mb-4">
              <svg className="w-7 h-7 fill-saffron" viewBox="0 0 24 24">
                <path d="M12 12c2.7 0 4.8-2.1 4.8-4.8S14.7 2.4 12 2.4 7.2 4.5 7.2 7.2 9.3 12 12 12zm0 2.4c-3.2 0-9.6 1.6-9.6 4.8v2.4h19.2v-2.4c0-3.2-6.4-4.8-9.6-4.8z"/>
              </svg>
            </div>
            <h1 className="font-playfair text-[28px] font-bold text-earth mb-2">Create Account</h1>
            <p className="text-[14px] text-text-muted">Join us and discover authentic Tripura crafts</p>
          </div>

          {error && (
            <div className="text-[13px] text-red-600 bg-red-50 border border-red-200 rounded-xl px-4 py-3 text-center mb-5">{error}</div>
          )}
          {success && (
            <div className="text-[13px] text-green-700 bg-green-50 border border-green-200 rounded-xl px-4 py-3 text-center mb-5">
              Account created successfully! Redirecting to login...
            </div>
          )}

          <form onSubmit={handleSubmit} className="flex flex-col gap-5">
            {[
              { label: 'Full Name',      name: 'fullName',         type: 'text',     placeholder: 'Your full name',       required: true },
              { label: 'Email Address',  name: 'email',            type: 'email',    placeholder: 'you@example.com',      required: true },
              { label: 'Phone Number',   name: 'phone',            type: 'tel',      placeholder: '+91 98765 43210',      required: false, optional: true },
              { label: 'Password',       name: 'password',         type: 'password', placeholder: 'Min. 6 characters',    required: true },
              { label: 'Confirm Password', name: 'confirmPassword',type: 'password', placeholder: 'Re-enter password',   required: true },
            ].map(({ label, name, type, placeholder, required, optional }) => (
              <div key={name}>
                <label className="block text-[13px] font-semibold text-text-mid mb-2">
                  {label}{' '}
                  {required
                    ? <span className="text-saffron">*</span>
                    : <span className="text-text-muted font-normal">(optional)</span>}
                </label>
                <input
                  type={type} name={name} value={form[name]}
                  onChange={handleChange} placeholder={placeholder}
                  required={required}
                  className="w-full px-4 py-3 border border-gold/20 rounded-xl text-[14px] text-text-dark bg-cream focus:outline-none focus:border-saffron focus:bg-white focus:ring-2 focus:ring-saffron/10 transition-all"
                />
              </div>
            ))}

            <label className="flex items-start gap-2.5 text-[13px] text-text-mid cursor-pointer">
              <input type="checkbox" required className="accent-saffron mt-0.5 flex-shrink-0" />
              <span>
                I agree to the{' '}
                <a href="#" className="text-saffron font-medium hover:underline">Terms of Service</a>
                {' '}and{' '}
                <a href="#" className="text-saffron font-medium hover:underline">Privacy Policy</a>
              </span>
            </label>

            <button
              type="submit" disabled={loading}
              className="w-full bg-saffron text-white py-3.5 rounded-xl text-[15px] font-semibold border-none cursor-pointer hover:bg-saffron-dark hover:-translate-y-0.5 hover:shadow-[0_8px_20px_rgba(224,123,57,0.2)] transition-all mt-1 disabled:opacity-60 disabled:cursor-not-allowed"
            >
              {loading ? 'Creating account...' : 'Create Account'}
            </button>

            <div className="flex items-center gap-3">
              <div className="flex-1 h-px bg-gold/20" />
              <span className="text-[12px] text-text-muted">or</span>
              <div className="flex-1 h-px bg-gold/20" />
            </div>

            <p className="text-center text-[14px] text-text-muted">
              Already have an account?{' '}
              <Link to="/login" className="text-saffron font-semibold no-underline hover:underline">Log In</Link>
            </p>
          </form>
        </div>
      </main>
    </>
  )
}
