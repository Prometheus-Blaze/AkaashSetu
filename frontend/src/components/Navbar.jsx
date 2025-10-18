import { useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { motion } from 'framer-motion'
import { 
  Bars3Icon, 
  XMarkIcon,
  UserIcon,
  MoonIcon,
  SunIcon
} from '@heroicons/react/24/outline'
import { useAuth } from '../contexts/AuthContext'

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false)
  const [isDarkMode, setIsDarkMode] = useState(true)
  const { user, logout } = useAuth()
  const location = useLocation()

  const navItems = [
    { name: 'Home', path: '/' },
    { name: 'Sky Map', path: '/sky-map' },
    { name: 'Events', path: '/events' },
    { name: 'Community', path: '/community' },
    { name: 'Learn', path: '/learn' },
  ]

  const toggleDarkMode = () => {
    setIsDarkMode(!isDarkMode)
    // Add dark mode toggle logic here
  }

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-space-black/80 backdrop-blur-md border-b border-space-blue/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-2">
            <motion.div
              className="w-8 h-8 bg-gradient-to-br from-space-electric to-space-violet rounded-lg flex items-center justify-center"
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
            >
              <span className="text-white font-bold text-sm">AS</span>
            </motion.div>
            <span className="text-xl font-space font-bold text-glow">
              AkaashSetu
            </span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            {navItems.map((item) => (
              <Link
                key={item.name}
                to={item.path}
                className={`px-3 py-2 rounded-md text-sm font-medium transition-all duration-300 ${
                  location.pathname === item.path
                    ? 'text-space-electric bg-space-blue/20'
                    : 'text-gray-300 hover:text-space-electric hover:bg-space-blue/10'
                }`}
              >
                {item.name}
              </Link>
            ))}
          </div>

          {/* Right side buttons */}
          <div className="flex items-center space-x-4">
            {/* Dark mode toggle */}
            <button
              onClick={toggleDarkMode}
              className="p-2 rounded-lg bg-space-dark border border-space-blue/30 hover:border-space-electric transition-colors"
            >
              {isDarkMode ? (
                <SunIcon className="w-5 h-5 text-celestial-gold" />
              ) : (
                <MoonIcon className="w-5 h-5 text-space-electric" />
              )}
            </button>

            {/* User menu */}
            {user ? (
              <div className="flex items-center space-x-3">
                <Link
                  to="/profile"
                  className="flex items-center space-x-2 px-3 py-2 rounded-lg bg-space-dark border border-space-blue/30 hover:border-space-electric transition-colors"
                >
                  <UserIcon className="w-5 h-5 text-space-electric" />
                  <span className="text-sm font-medium">{user.name}</span>
                </Link>
                <button
                  onClick={logout}
                  className="px-4 py-2 text-sm font-medium text-gray-300 hover:text-space-electric transition-colors"
                >
                  Logout
                </button>
              </div>
            ) : (
              <div className="flex items-center space-x-3">
                <Link
                  to="/login"
                  className="px-4 py-2 text-sm font-medium text-gray-300 hover:text-space-electric transition-colors"
                >
                  Login
                </Link>
                <Link
                  to="/register"
                  className="btn-primary text-sm"
                >
                  Sign Up
                </Link>
              </div>
            )}

            {/* Mobile menu button */}
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="md:hidden p-2 rounded-lg bg-space-dark border border-space-blue/30 hover:border-space-electric transition-colors"
            >
              {isOpen ? (
                <XMarkIcon className="w-6 h-6 text-space-electric" />
              ) : (
                <Bars3Icon className="w-6 h-6 text-space-electric" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden border-t border-space-blue/30"
          >
            <div className="px-2 pt-2 pb-3 space-y-1">
              {navItems.map((item) => (
                <Link
                  key={item.name}
                  to={item.path}
                  className={`block px-3 py-2 rounded-md text-base font-medium transition-colors ${
                    location.pathname === item.path
                      ? 'text-space-electric bg-space-blue/20'
                      : 'text-gray-300 hover:text-space-electric hover:bg-space-blue/10'
                  }`}
                  onClick={() => setIsOpen(false)}
                >
                  {item.name}
                </Link>
              ))}
            </div>
          </motion.div>
        )}
      </div>
    </nav>
  )
}

export default Navbar


