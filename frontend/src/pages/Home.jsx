import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { 
  CloudIcon,
  SunIcon,
  MoonIcon,
  StarIcon,
  EyeIcon,
  CalendarIcon,
  MapIcon,
  LocationMarkerIcon
} from '@heroicons/react/24/outline'
import { useAuth } from '../contexts/AuthContext'
import { celestialService } from '../services/celestialService'
import { weatherService } from '../services/weatherService'
import { locationService } from '../services/locationService'

const Home = () => {
  const { user } = useAuth()
  const [celestialData, setCelestialData] = useState(null)
  const [weatherData, setWeatherData] = useState(null)
  const [locationSuggestions, setLocationSuggestions] = useState(null)
  const [userLocation, setUserLocation] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchData = async () => {
      try {
        // Try to get user location first
        try {
          const location = await locationService.getCurrentLocation()
          setUserLocation(location)
          
          // Get location-based suggestions
          const suggestions = await locationService.getLocationBasedSuggestions(
            location.latitude, 
            location.longitude
          )
          setLocationSuggestions(suggestions)
        } catch (locationError) {
          console.log('Location detection failed, using default data')
        }

        const [celestial, weather] = await Promise.all([
          celestialService.getTodayHighlights(),
          weatherService.getCurrentWeather()
        ])
        setCelestialData(celestial)
        setWeatherData(weather)
      } catch (error) {
        console.error('Error fetching data:', error)
      } finally {
        setLoading(false)
      }
    }

    fetchData()
  }, [])

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 }
  }

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <motion.div
          className="w-16 h-16 border-4 border-space-electric border-t-transparent rounded-full"
          animate={{ rotate: 360 }}
          transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
        />
      </div>
    )
  }

  return (
    <div className="pt-16 min-h-screen">
      {/* Hero Section */}
      <motion.section
        className="relative py-20 px-4 sm:px-6 lg:px-8"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        <div className="max-w-7xl mx-auto text-center">
          <motion.h1
            className="text-5xl md:text-7xl font-space font-bold mb-6"
            variants={itemVariants}
          >
            <span className="text-glow">Welcome to</span>
            <br />
            <span className="bg-gradient-to-r from-space-electric via-space-violet to-celestial-nebula bg-clip-text text-transparent">
              AkaashSetu
            </span>
          </motion.h1>
          
          <motion.p
            className="text-xl text-gray-300 mb-8 max-w-3xl mx-auto"
            variants={itemVariants}
          >
            Your cosmic gateway to celestial events, astronomical phenomena, 
            and the wonders of the night sky. Explore, discover, and connect 
            with the universe.
          </motion.p>

          {user && (
            <motion.div
              className="text-space-electric text-lg font-medium"
              variants={itemVariants}
            >
              Welcome back, {user.name}! 🌟
            </motion.div>
          )}

          {userLocation && (
            <motion.div
              className="mt-4 flex items-center justify-center space-x-2 text-sm text-gray-400"
              variants={itemVariants}
            >
              <LocationMarkerIcon className="w-4 h-4" />
              <span>
                {userLocation.latitude.toFixed(4)}°, {userLocation.longitude.toFixed(4)}°
                {locationSuggestions?.location && (
                  <span className="ml-2 text-space-electric">
                    • {locationSuggestions.location.city}, {locationSuggestions.location.country}
                  </span>
                )}
              </span>
            </motion.div>
          )}
        </div>
      </motion.section>

      {/* Dashboard Cards */}
      <motion.section
        className="py-12 px-4 sm:px-6 lg:px-8"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        <div className="max-w-7xl mx-auto">
          <motion.h2
            className="text-3xl font-space font-bold text-center mb-12 text-glow"
            variants={itemVariants}
          >
            Today's Celestial Highlights
          </motion.h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {/* Moon Phase Card */}
            <motion.div
              className="card hover:shadow-2xl hover:shadow-space-electric/10 transition-all duration-300"
              variants={itemVariants}
              whileHover={{ scale: 1.02 }}
            >
              <div className="flex items-center space-x-4 mb-4">
                <div className="w-12 h-12 bg-gradient-to-br from-celestial-silver to-space-electric rounded-full flex items-center justify-center">
                  <MoonIcon className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-white">Moon Phase</h3>
                  <p className="text-sm text-gray-400">Current lunar cycle</p>
                </div>
              </div>
              <div className="text-center">
                <div className="text-4xl mb-2">🌕</div>
                <p className="text-space-electric font-medium">Full Moon</p>
                <p className="text-sm text-gray-400 mt-1">98% illuminated</p>
              </div>
            </motion.div>

            {/* Weather Conditions */}
            <motion.div
              className="card hover:shadow-2xl hover:shadow-space-electric/10 transition-all duration-300"
              variants={itemVariants}
              whileHover={{ scale: 1.02 }}
            >
              <div className="flex items-center space-x-4 mb-4">
                <div className="w-12 h-12 bg-gradient-to-br from-space-electric to-space-violet rounded-full flex items-center justify-center">
                  <CloudIcon className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-white">Sky Conditions</h3>
                  <p className="text-sm text-gray-400">Viewing quality</p>
                </div>
              </div>
              <div className="space-y-2">
                <div className="flex justify-between">
                  <span className="text-gray-400">Cloud Cover</span>
                  <span className="text-space-electric">15%</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-400">Visibility</span>
                  <span className="text-green-400">Excellent</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-400">Light Pollution</span>
                  <span className="text-yellow-400">Low</span>
                </div>
              </div>
            </motion.div>

            {/* ISS Pass */}
            <motion.div
              className="card hover:shadow-2xl hover:shadow-space-electric/10 transition-all duration-300"
              variants={itemVariants}
              whileHover={{ scale: 1.02 }}
            >
              <div className="flex items-center space-x-4 mb-4">
                <div className="w-12 h-12 bg-gradient-to-br from-celestial-gold to-space-electric rounded-full flex items-center justify-center">
                  <StarIcon className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-white">ISS Pass</h3>
                  <p className="text-sm text-gray-400">Next visible pass</p>
                </div>
              </div>
              <div className="text-center">
                <div className="text-4xl mb-2">🛰️</div>
                <p className="text-space-electric font-medium">Tonight 8:45 PM</p>
                <p className="text-sm text-gray-400 mt-1">Duration: 4 minutes</p>
              </div>
            </motion.div>

            {/* Quick Actions */}
            <motion.div
              className="card hover:shadow-2xl hover:shadow-space-electric/10 transition-all duration-300"
              variants={itemVariants}
              whileHover={{ scale: 1.02 }}
            >
              <h3 className="text-lg font-semibold text-white mb-4">Quick Actions</h3>
              <div className="space-y-3">
                <button className="w-full btn-primary text-sm py-2">
                  <MapIcon className="w-4 h-4 inline mr-2" />
                  Open Sky Map
                </button>
                <button className="w-full btn-secondary text-sm py-2">
                  <CalendarIcon className="w-4 h-4 inline mr-2" />
                  View Events
                </button>
                <button className="w-full btn-secondary text-sm py-2">
                  <EyeIcon className="w-4 h-4 inline mr-2" />
                  Visibility Report
                </button>
              </div>
            </motion.div>

            {/* Planetary Positions */}
            <motion.div
              className="card hover:shadow-2xl hover:shadow-space-electric/10 transition-all duration-300"
              variants={itemVariants}
              whileHover={{ scale: 1.02 }}
            >
              <h3 className="text-lg font-semibold text-white mb-4">Visible Planets</h3>
              <div className="space-y-3">
                {[
                  { name: 'Mars', visibility: 'High', icon: '🔴' },
                  { name: 'Jupiter', visibility: 'High', icon: '🟠' },
                  { name: 'Venus', visibility: 'Medium', icon: '🟡' },
                  { name: 'Saturn', visibility: 'Low', icon: '🟤' },
                ].map((planet) => (
                  <div key={planet.name} className="flex items-center justify-between">
                    <div className="flex items-center space-x-2">
                      <span className="text-lg">{planet.icon}</span>
                      <span className="text-gray-300">{planet.name}</span>
                    </div>
                    <span className={`text-sm px-2 py-1 rounded ${
                      planet.visibility === 'High' ? 'bg-green-500/20 text-green-400' :
                      planet.visibility === 'Medium' ? 'bg-yellow-500/20 text-yellow-400' :
                      'bg-red-500/20 text-red-400'
                    }`}>
                      {planet.visibility}
                    </span>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Upcoming Events */}
            <motion.div
              className="card hover:shadow-2xl hover:shadow-space-electric/10 transition-all duration-300"
              variants={itemVariants}
              whileHover={{ scale: 1.02 }}
            >
              <h3 className="text-lg font-semibold text-white mb-4">Upcoming Events</h3>
              <div className="space-y-3">
                {[
                  { name: 'Meteor Shower', date: 'Dec 13', time: '2:00 AM' },
                  { name: 'Lunar Eclipse', date: 'Dec 20', time: '10:30 PM' },
                  { name: 'Planetary Conjunction', date: 'Dec 25', time: '6:45 PM' },
                ].map((event) => (
                  <div key={event.name} className="flex items-center justify-between p-2 bg-space-blue/10 rounded-lg">
                    <div>
                      <p className="text-sm font-medium text-white">{event.name}</p>
                      <p className="text-xs text-gray-400">{event.date} at {event.time}</p>
                    </div>
                    <button className="text-space-electric hover:text-space-violet transition-colors">
                      <EyeIcon className="w-4 h-4" />
                    </button>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </motion.section>

      {/* Location-Based Suggestions */}
      {locationSuggestions && (
        <motion.section
          className="py-12 px-4 sm:px-6 lg:px-8"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          <div className="max-w-7xl mx-auto">
            <motion.h2
              className="text-3xl font-space font-bold text-center mb-12 text-glow"
              variants={itemVariants}
            >
              Personalized Celestial Recommendations
            </motion.h2>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {/* Best Viewing Times */}
              <motion.div
                className="card"
                variants={itemVariants}
                whileHover={{ scale: 1.02 }}
              >
                <h3 className="text-xl font-semibold text-white mb-4 flex items-center space-x-2">
                  <ClockIcon className="w-6 h-6 text-space-electric" />
                  <span>Best Viewing Times</span>
                </h3>
                <div className="space-y-3">
                  {locationSuggestions.suggestions.bestViewingTimes.map((time, index) => (
                    <div key={index} className="flex items-center justify-between p-3 bg-space-blue/10 rounded-lg">
                      <div>
                        <p className="font-medium text-white">{time.time}</p>
                        <p className="text-sm text-gray-400">{time.reason}</p>
                      </div>
                      <span className={`px-2 py-1 rounded text-xs font-medium ${
                        time.quality === 'Perfect' ? 'bg-green-500/20 text-green-400' :
                        time.quality === 'Excellent' ? 'bg-blue-500/20 text-blue-400' :
                        'bg-yellow-500/20 text-yellow-400'
                      }`}>
                        {time.quality}
                      </span>
                    </div>
                  ))}
                </div>
              </motion.div>

              {/* Recommended Equipment */}
              <motion.div
                className="card"
                variants={itemVariants}
                whileHover={{ scale: 1.02 }}
              >
                <h3 className="text-xl font-semibold text-white mb-4 flex items-center space-x-2">
                  <EyeIcon className="w-6 h-6 text-space-electric" />
                  <span>Recommended Equipment</span>
                </h3>
                <div className="space-y-3">
                  {locationSuggestions.suggestions.equipment.map((item, index) => (
                    <div key={index} className="flex items-center justify-between p-3 bg-space-blue/10 rounded-lg">
                      <div>
                        <p className="font-medium text-white">{item.type}</p>
                        <p className="text-sm text-gray-400">{item.reason}</p>
                      </div>
                      <span className={`px-2 py-1 rounded text-xs font-medium ${
                        item.priority === 'High' ? 'bg-red-500/20 text-red-400' :
                        item.priority === 'Medium' ? 'bg-yellow-500/20 text-yellow-400' :
                        'bg-green-500/20 text-green-400'
                      }`}>
                        {item.priority}
                      </span>
                    </div>
                  ))}
                </div>
              </motion.div>

              {/* Viewing Tips */}
              <motion.div
                className="card lg:col-span-2"
                variants={itemVariants}
                whileHover={{ scale: 1.02 }}
              >
                <h3 className="text-xl font-semibold text-white mb-4 flex items-center space-x-2">
                  <StarIcon className="w-6 h-6 text-space-electric" />
                  <span>Viewing Tips for Your Location</span>
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {locationSuggestions.suggestions.tips.map((tip, index) => (
                    <div key={index} className="flex items-start space-x-3 p-3 bg-space-blue/10 rounded-lg">
                      <div className="w-2 h-2 bg-space-electric rounded-full mt-2 flex-shrink-0" />
                      <p className="text-gray-300">{tip}</p>
                    </div>
                  ))}
                </div>
              </motion.div>
            </div>
          </div>
        </motion.section>
      )}
    </div>
  )
}

export default Home

