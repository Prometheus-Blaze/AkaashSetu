import { useState, useEffect, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { 
  MapIcon,
  LocationMarkerIcon,
  EyeIcon,
  ClockIcon,
  CompassIcon,
  StarIcon,
  MoonIcon,
  SunIcon
} from '@heroicons/react/24/outline'
import { locationService } from '../services/locationService'

const SkyMap = () => {
  const [userLocation, setUserLocation] = useState(null)
  const [locationSuggestions, setLocationSuggestions] = useState(null)
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState(null)
  const [showLocationModal, setShowLocationModal] = useState(false)
  const [manualLocation, setManualLocation] = useState({ lat: '', lng: '' })
  const canvasRef = useRef(null)

  useEffect(() => {
    // Try to get location automatically
    detectLocation()
    
    // Initialize 3D sky map
    initializeSkyMap()
  }, [])

  const detectLocation = async () => {
    setIsLoading(true)
    setError(null)
    
    try {
      const location = await locationService.getCurrentLocation()
      setUserLocation(location)
      
      // Get location-based suggestions
      const suggestions = await locationService.getLocationBasedSuggestions(
        location.latitude, 
        location.longitude
      )
      setLocationSuggestions(suggestions)
    } catch (error) {
      console.error('Location detection failed:', error)
      setError('Unable to detect your location. Please enter it manually.')
      setShowLocationModal(true)
    } finally {
      setIsLoading(false)
    }
  }

  const handleManualLocation = async () => {
    if (!manualLocation.lat || !manualLocation.lng) {
      setError('Please enter both latitude and longitude')
      return
    }

    setIsLoading(true)
    setError(null)

    try {
      const lat = parseFloat(manualLocation.lat)
      const lng = parseFloat(manualLocation.lng)
      
      if (isNaN(lat) || isNaN(lng)) {
        throw new Error('Invalid coordinates')
      }

      const location = { latitude: lat, longitude: lng }
      setUserLocation(location)
      
      const suggestions = await locationService.getLocationBasedSuggestions(lat, lng)
      setLocationSuggestions(suggestions)
      setShowLocationModal(false)
    } catch (error) {
      setError('Invalid coordinates. Please check your input.')
    } finally {
      setIsLoading(false)
    }
  }

  const initializeSkyMap = () => {
    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext('2d')
    const width = canvas.width = canvas.offsetWidth
    const height = canvas.height = canvas.offsetHeight

    // Draw star field
    drawStarField(ctx, width, height)
    
    // Draw constellations
    drawConstellations(ctx, width, height)
    
    // Draw planets
    drawPlanets(ctx, width, height)
    
    // Draw celestial events
    if (locationSuggestions) {
      drawCelestialEvents(ctx, width, height)
    }
  }

  const drawStarField = (ctx, width, height) => {
    ctx.fillStyle = '#0a0b1e'
    ctx.fillRect(0, 0, width, height)

    // Draw stars
    for (let i = 0; i < 200; i++) {
      const x = Math.random() * width
      const y = Math.random() * height
      const size = Math.random() * 2 + 0.5
      const opacity = Math.random() * 0.8 + 0.2

      ctx.fillStyle = `rgba(255, 255, 255, ${opacity})`
      ctx.beginPath()
      ctx.arc(x, y, size, 0, Math.PI * 2)
      ctx.fill()
    }
  }

  const drawConstellations = (ctx, width, height) => {
    const constellations = [
      { name: 'Orion', stars: [[width * 0.3, height * 0.4], [width * 0.35, height * 0.35], [width * 0.4, height * 0.4]] },
      { name: 'Ursa Major', stars: [[width * 0.2, height * 0.2], [width * 0.25, height * 0.15], [width * 0.3, height * 0.2]] },
      { name: 'Cassiopeia', stars: [[width * 0.7, height * 0.3], [width * 0.75, height * 0.25], [width * 0.8, height * 0.3]] }
    ]

    constellations.forEach(constellation => {
      ctx.strokeStyle = 'rgba(0, 212, 255, 0.3)'
      ctx.lineWidth = 1
      
      for (let i = 0; i < constellation.stars.length - 1; i++) {
        ctx.beginPath()
        ctx.moveTo(constellation.stars[i][0], constellation.stars[i][1])
        ctx.lineTo(constellation.stars[i + 1][0], constellation.stars[i + 1][1])
        ctx.stroke()
      }

      // Draw constellation name
      ctx.fillStyle = 'rgba(139, 92, 246, 0.7)'
      ctx.font = '12px Exo 2'
      ctx.fillText(constellation.name, constellation.stars[0][0], constellation.stars[0][1] - 10)
    })
  }

  const drawPlanets = (ctx, width, height) => {
    const planets = [
      { name: 'Mars', x: width * 0.2, y: height * 0.6, color: '#ff6b6b', size: 4 },
      { name: 'Jupiter', x: width * 0.7, y: height * 0.3, color: '#ffa726', size: 6 },
      { name: 'Venus', x: width * 0.4, y: height * 0.7, color: '#ffeb3b', size: 3 },
      { name: 'Saturn', x: width * 0.8, y: height * 0.5, color: '#ff9800', size: 5 }
    ]

    planets.forEach(planet => {
      // Draw planet
      ctx.fillStyle = planet.color
      ctx.beginPath()
      ctx.arc(planet.x, planet.y, planet.size, 0, Math.PI * 2)
      ctx.fill()

      // Draw planet name
      ctx.fillStyle = 'rgba(255, 255, 255, 0.8)'
      ctx.font = '10px Exo 2'
      ctx.fillText(planet.name, planet.x - 15, planet.y + 20)
    })
  }

  const drawCelestialEvents = (ctx, width, height) => {
    if (!locationSuggestions?.celestialEvents) return

    locationSuggestions.celestialEvents.forEach((event, index) => {
      const x = width * 0.1 + (index * width * 0.2)
      const y = height * 0.8

      // Draw event marker
      ctx.fillStyle = event.visibility > 80 ? '#4caf50' : event.visibility > 60 ? '#ff9800' : '#f44336'
      ctx.beginPath()
      ctx.arc(x, y, 8, 0, Math.PI * 2)
      ctx.fill()

      // Draw event name
      ctx.fillStyle = 'rgba(255, 255, 255, 0.9)'
      ctx.font = 'bold 12px Exo 2'
      ctx.fillText(event.name, x - 30, y - 15)
    })
  }

  useEffect(() => {
    if (locationSuggestions) {
      initializeSkyMap()
    }
  }, [locationSuggestions])

  return (
    <div className="pt-16 min-h-screen">
      {/* Header */}
      <motion.div
        className="container mx-auto px-4 py-8"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-4xl font-space font-bold text-glow mb-2">
              Interactive Sky Map
            </h1>
            <p className="text-gray-400">
              Explore the cosmos from your location
            </p>
          </div>
          
          <div className="flex space-x-4">
            <button
              onClick={detectLocation}
              disabled={isLoading}
              className="btn-primary flex items-center space-x-2"
            >
              <LocationMarkerIcon className="w-5 h-5" />
              <span>{isLoading ? 'Detecting...' : 'Detect Location'}</span>
            </button>
            
            <button
              onClick={() => setShowLocationModal(true)}
              className="btn-secondary flex items-center space-x-2"
            >
              <MapIcon className="w-5 h-5" />
              <span>Enter Location</span>
            </button>
          </div>
        </div>

        {/* Location Status */}
        {userLocation && (
          <motion.div
            className="card mb-6"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.3 }}
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-4">
                <div className="w-12 h-12 bg-gradient-to-br from-space-electric to-space-violet rounded-full flex items-center justify-center">
                  <LocationMarkerIcon className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-white">
                    Current Location
                  </h3>
                  <p className="text-sm text-gray-400">
                    {userLocation.latitude.toFixed(4)}°, {userLocation.longitude.toFixed(4)}°
                  </p>
                  {locationSuggestions?.location && (
                    <p className="text-sm text-space-electric">
                      {locationSuggestions.location.city}, {locationSuggestions.location.country}
                    </p>
                  )}
                </div>
              </div>
              
              <div className="text-right">
                <p className="text-sm text-gray-400">Accuracy</p>
                <p className="text-space-electric font-medium">
                  ±{userLocation.accuracy?.toFixed(0)}m
                </p>
              </div>
            </div>
          </motion.div>
        )}

        {/* Error Message */}
        {error && (
          <motion.div
            className="bg-red-500/20 border border-red-500/30 rounded-lg p-4 mb-6"
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <p className="text-red-400">{error}</p>
          </motion.div>
        )}

        {/* Sky Map Canvas */}
        <div className="card p-0 overflow-hidden">
          <div className="relative">
            <canvas
              ref={canvasRef}
              className="w-full h-96 bg-space-black"
              style={{ minHeight: '400px' }}
            />
            
            {/* Map Controls */}
            <div className="absolute top-4 right-4 flex flex-col space-y-2">
              <button className="p-2 bg-space-dark/80 backdrop-blur-sm rounded-lg hover:bg-space-electric/20 transition-colors">
                <EyeIcon className="w-5 h-5 text-white" />
              </button>
              <button className="p-2 bg-space-dark/80 backdrop-blur-sm rounded-lg hover:bg-space-electric/20 transition-colors">
                <CompassIcon className="w-5 h-5 text-white" />
              </button>
              <button className="p-2 bg-space-dark/80 backdrop-blur-sm rounded-lg hover:bg-space-electric/20 transition-colors">
                <ClockIcon className="w-5 h-5 text-white" />
              </button>
            </div>
          </div>
        </div>

        {/* Location-Based Suggestions */}
        {locationSuggestions && (
          <motion.div
            className="mt-8"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <h2 className="text-2xl font-space font-bold text-glow mb-6">
              Celestial Events Near You
            </h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {locationSuggestions.celestialEvents.map((event, index) => (
                <motion.div
                  key={index}
                  className="card hover:shadow-2xl hover:shadow-space-electric/10 transition-all duration-300"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3, delay: index * 0.1 }}
                  whileHover={{ scale: 1.02 }}
                >
                  <div className="flex items-center space-x-3 mb-4">
                    <div className={`w-3 h-3 rounded-full ${
                      event.visibility > 80 ? 'bg-green-400' : 
                      event.visibility > 60 ? 'bg-yellow-400' : 'bg-red-400'
                    }`} />
                    <h3 className="text-lg font-semibold text-white">{event.name}</h3>
                  </div>
                  
                  <p className="text-gray-400 text-sm mb-3">{event.description}</p>
                  
                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-400">Best Time:</span>
                      <span className="text-space-electric">{event.bestViewingTime}</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-400">Direction:</span>
                      <span className="text-space-electric">{event.direction}</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-400">Visibility:</span>
                      <span className="text-space-electric">{event.visibility}%</span>
                    </div>
                  </div>
                  
                  <div className="mt-4">
                    <h4 className="text-sm font-medium text-space-electric mb-2">Viewing Tips:</h4>
                    <ul className="text-xs text-gray-400 space-y-1">
                      {event.viewingTips?.map((tip, tipIndex) => (
                        <li key={tipIndex}>• {tip}</li>
                      ))}
                    </ul>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        )}
      </motion.div>

      {/* Location Modal */}
      <AnimatePresence>
        {showLocationModal && (
          <motion.div
            className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <motion.div
              className="card max-w-md w-full"
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
            >
              <h3 className="text-xl font-semibold text-white mb-4">
                Enter Your Location
              </h3>
              
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">
                    Latitude
                  </label>
                  <input
                    type="number"
                    step="any"
                    value={manualLocation.lat}
                    onChange={(e) => setManualLocation({ ...manualLocation, lat: e.target.value })}
                    className="w-full px-4 py-3 bg-space-dark border border-space-blue/30 rounded-lg text-white placeholder-gray-500 focus:border-space-electric focus:outline-none transition-colors"
                    placeholder="e.g., 40.7128"
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">
                    Longitude
                  </label>
                  <input
                    type="number"
                    step="any"
                    value={manualLocation.lng}
                    onChange={(e) => setManualLocation({ ...manualLocation, lng: e.target.value })}
                    className="w-full px-4 py-3 bg-space-dark border border-space-blue/30 rounded-lg text-white placeholder-gray-500 focus:border-space-electric focus:outline-none transition-colors"
                    placeholder="e.g., -74.0060"
                  />
                </div>
                
                {error && (
                  <p className="text-red-400 text-sm">{error}</p>
                )}
              </div>
              
              <div className="flex space-x-3 mt-6">
                <button
                  onClick={handleManualLocation}
                  disabled={isLoading}
                  className="flex-1 btn-primary"
                >
                  {isLoading ? 'Loading...' : 'Set Location'}
                </button>
                <button
                  onClick={() => {
                    setShowLocationModal(false)
                    setError(null)
                  }}
                  className="flex-1 btn-secondary"
                >
                  Cancel
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

export default SkyMap

