import { motion } from 'framer-motion'

const Events = () => {
  return (
    <div className="pt-16 min-h-screen">
      <motion.div
        className="container mx-auto px-4 py-20"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <h1 className="text-4xl font-space font-bold text-center mb-8 text-glow">
          Celestial Events Explorer
        </h1>
        <div className="card text-center">
          <p className="text-gray-400 mb-4">
            🚧 Events Explorer coming soon! 🚧
          </p>
          <p className="text-sm text-gray-500">
            This will include a comprehensive timeline of upcoming celestial events, 
            eclipse predictions, meteor showers, and planetary alignments.
          </p>
        </div>
      </motion.div>
    </div>
  )
}

export default Events


