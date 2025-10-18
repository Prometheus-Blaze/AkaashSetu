import { motion } from 'framer-motion'
import { 
  Heart,
  Github,
  Twitter,
  Mail
} from 'lucide-react'

const Footer = () => {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="bg-space-dark/50 border-t border-space-blue/30 mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="col-span-1 md:col-span-2">
            <motion.div
              className="flex items-center space-x-2 mb-4"
              whileHover={{ scale: 1.05 }}
            >
              <div className="w-8 h-8 bg-gradient-to-br from-space-electric to-space-violet rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-sm">AS</span>
              </div>
              <span className="text-xl font-space font-bold text-glow">
                AkaashSetu
              </span>
            </motion.div>
            <p className="text-gray-400 text-sm leading-relaxed max-w-md">
              Bridging humanity and the cosmos. Explore celestial events, 
              track astronomical phenomena, and connect with fellow stargazers 
              in our cosmic community.
            </p>
            <p className="text-space-electric text-sm mt-2 font-medium">
              AkaashSetu – Bridging humanity and the cosmos.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-white font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-2">
              {[
                { name: 'Sky Map', href: '/sky-map' },
                { name: 'Events', href: '/events' },
                { name: 'Community', href: '/community' },
                { name: 'Learning Hub', href: '/learn' },
              ].map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    className="text-gray-400 hover:text-space-electric transition-colors text-sm"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Connect */}
          <div>
            <h3 className="text-white font-semibold mb-4">Connect</h3>
            <div className="flex space-x-4">
              <motion.a
                href="https://github.com"
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 bg-space-dark border border-space-blue/30 rounded-lg hover:border-space-electric transition-colors"
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
              >
                <Github className="w-5 h-5 text-gray-400 hover:text-space-electric transition-colors" />
              </motion.a>
              <motion.a
                href="https://twitter.com"
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 bg-space-dark border border-space-blue/30 rounded-lg hover:border-space-electric transition-colors"
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
              >
                <Twitter className="w-5 h-5 text-gray-400 hover:text-space-electric transition-colors" />
              </motion.a>
              <motion.a
                href="mailto:contact@akaashsetu.com"
                className="p-2 bg-space-dark border border-space-blue/30 rounded-lg hover:border-space-electric transition-colors"
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
              >
                <Mail className="w-5 h-5 text-gray-400 hover:text-space-electric transition-colors" />
              </motion.a>
            </div>
          </div>
        </div>

        {/* Bottom section */}
        <div className="border-t border-space-blue/30 mt-8 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <p className="text-gray-400 text-sm">
              © {currentYear} AkaashSetu. All rights reserved.
            </p>
            <div className="flex items-center space-x-1 mt-4 md:mt-0">
              <span className="text-gray-400 text-sm">Made with</span>
              <motion.div
                animate={{ scale: [1, 1.2, 1] }}
                transition={{ duration: 1, repeat: Infinity }}
              >
                <Heart className="w-4 h-4 text-red-500" />
              </motion.div>
              <span className="text-gray-400 text-sm">for stargazers</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer
