import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

export default function Navbar() {
  const navigate = useNavigate()
  const { isLoggedIn, user, logout } = useAuth()
  const [dropdownOpen, setDropdownOpen] = useState(false)

  const handleLogout = () => {
    logout()
    setDropdownOpen(false)
    navigate('/')
  }

  // First letter of name for avatar
  const avatar = user?.full_name?.charAt(0)?.toUpperCase() || '?'

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-10 py-4 bg-cream/90 backdrop-blur-md border-b border-gold/15">

      {/* Logo */}
      <Link to="/" className="flex items-center gap-2.5 no-underline">
        <div className="w-9 h-9 bg-saffron rounded-full flex items-center justify-center flex-shrink-0">
          <svg className="w-5 h-5 fill-white" viewBox="0 0 24 24">
            <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 14l-4-4 1.41-1.41L10 13.17l6.59-6.59L18 8l-8 8z" />
          </svg>
        </div>
        <span className="font-playfair text-lg font-bold text-earth">Sanatani Sewa</span>
      </Link>

      {/* Links */}
      <ul className="hidden md:flex gap-7 list-none">
        {[
          { label: 'Home',       to: '/#home' },
          { label: 'Shop',       to: '/#shop' },
          { label: 'Categories', to: '/#categories' },
          { label: 'Artisans',   to: '/#artisans' },
          { label: 'Blog',       to: '/blog' },
          { label: 'About Us',   to: '/#about' },
          { label: 'Contact',    to: '/#contact' },
        ].map(({ label, to }) => (
          <li key={label}>
            <Link
              to={to}
              className="text-[13px] text-text-mid font-medium tracking-wide no-underline hover:text-saffron transition-colors"
            >
              {label}
            </Link>
          </li>
        ))}
      </ul>

      {/* Actions */}
      <div className="flex items-center gap-3">
        <span className="text-lg cursor-pointer text-text-mid">🔍</span>
        <span className="text-lg cursor-pointer text-text-mid">🛒</span>

        {isLoggedIn ? (
          /* ── Logged-in state: avatar + dropdown ── */
          <div className="relative">
            <button
              onClick={() => setDropdownOpen(prev => !prev)}
              className="flex items-center gap-2 cursor-pointer border-none bg-transparent"
            >
              {/* Avatar circle */}
              <div className="w-9 h-9 bg-earth rounded-full flex items-center justify-center text-white font-semibold text-[14px]">
                {avatar}
              </div>
              <div className="hidden md:block text-left">
                <div className="text-[13px] font-semibold text-text-dark leading-tight">
                  {user?.full_name?.split(' ')[0]}
                </div>
                <div className="text-[11px] text-text-muted leading-tight">My Account</div>
              </div>
              {/* Chevron */}
              <svg
                className={`w-3.5 h-3.5 text-text-muted transition-transform ${dropdownOpen ? 'rotate-180' : ''}`}
                fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}
              >
                <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
              </svg>
            </button>

            {/* Dropdown */}
            {dropdownOpen && (
              <div className="absolute right-0 top-12 w-56 bg-white rounded-2xl shadow-[0_8px_30px_rgba(0,0,0,0.12)] border border-gold/10 py-2 z-50">
                {/* User info header */}
                <div className="px-4 py-3 border-b border-gold/10">
                  <div className="text-[13px] font-semibold text-text-dark">{user?.full_name}</div>
                  <div className="text-[11px] text-text-muted truncate">{user?.email}</div>
                </div>

                {[
                  { icon: '👤', label: 'My Profile' },
                  { icon: '📦', label: 'My Orders' },
                  { icon: '❤️', label: 'Wishlist' },
                ].map(({ icon, label }) => (
                  <button
                    key={label}
                    className="w-full flex items-center gap-3 px-4 py-2.5 text-[13px] text-text-mid hover:bg-cream hover:text-earth transition-colors bg-transparent border-none cursor-pointer text-left"
                  >
                    <span>{icon}</span> {label}
                  </button>
                ))}

                <div className="border-t border-gold/10 mt-1 pt-1">
                  <button
                    onClick={handleLogout}
                    className="w-full flex items-center gap-3 px-4 py-2.5 text-[13px] text-red-500 hover:bg-red-50 transition-colors bg-transparent border-none cursor-pointer text-left"
                  >
                    <span>🚪</span> Logout
                  </button>
                </div>
              </div>
            )}
          </div>
        ) : (
          /* ── Logged-out state: Login button ── */
          <button
            onClick={() => navigate('/login')}
            className="bg-transparent border border-earth text-earth px-[18px] py-[7px] rounded-full text-[13px] cursor-pointer hover:bg-earth hover:text-white transition-all"
          >
            Login
          </button>
        )}
      </div>
    </nav>
  )
}
