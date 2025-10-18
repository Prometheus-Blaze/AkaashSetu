import { motion } from 'framer-motion'
import { useAuth } from '../contexts/AuthContext'

const Profile = () => {
  const { user } = useAuth()

  return (
    <div className="pt-16 min-h-screen">
      <motion.div
        className="container mx-auto px-4 py-20"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <h1 className="text-4xl font-space font-bold text-center mb-8 text-glow">
          User Profile
        </h1>
        <div className="card text-center">
          {user ? (
            <div>
              <p className="text-gray-400 mb-4">
                Welcome, {user.name}! 👋
              </p>
              <p className="text-sm text-gray-500">
                Profile management features coming soon!
              </p>
            </div>
          ) : (
            <div>
              <p className="text-gray-400 mb-4">
                Please log in to view your profile
              </p>
            </div>
          )}
        </div>
      </motion.div>
    </div>
  )
}

export default Profile


