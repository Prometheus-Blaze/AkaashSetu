import { motion } from 'framer-motion'

const Learning = () => {
  return (
    <div className="pt-16 min-h-screen">
      <motion.div
        className="container mx-auto px-4 py-20"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <h1 className="text-4xl font-space font-bold text-center mb-8 text-glow">
          Learning Hub & SetuBot
        </h1>
        <div className="card text-center">
          <p className="text-gray-400 mb-4">
            🚧 Learning Hub coming soon! 🚧
          </p>
          <p className="text-sm text-gray-500">
            This will include educational content about astronomy, constellation guides, 
            and SetuBot - an AI assistant for answering astronomy questions.
          </p>
        </div>
      </motion.div>
    </div>
  )
}

export default Learning


