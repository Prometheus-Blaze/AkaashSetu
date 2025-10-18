// Location Service for geolocation and celestial suggestions
class LocationService {
  constructor() {
    this.userLocation = null
    this.watchId = null
  }

  // Get user's current location
  async getCurrentLocation() {
    return new Promise((resolve, reject) => {
      if (!navigator.geolocation) {
        reject(new Error('Geolocation is not supported by this browser'))
        return
      }

      navigator.geolocation.getCurrentPosition(
        (position) => {
          const location = {
            latitude: position.coords.latitude,
            longitude: position.coords.longitude,
            accuracy: position.coords.accuracy,
            timestamp: position.timestamp
          }
          this.userLocation = location
          resolve(location)
        },
        (error) => {
          reject(error)
        },
        {
          enableHighAccuracy: true,
          timeout: 10000,
          maximumAge: 300000 // 5 minutes
        }
      )
    })
  }

  // Watch location changes
  watchLocation(callback) {
    if (!navigator.geolocation) {
      throw new Error('Geolocation is not supported')
    }

    this.watchId = navigator.geolocation.watchPosition(
      (position) => {
        const location = {
          latitude: position.coords.latitude,
          longitude: position.coords.longitude,
          accuracy: position.coords.accuracy,
          timestamp: position.timestamp
        }
        this.userLocation = location
        callback(location)
      },
      (error) => {
        console.error('Location watch error:', error)
      },
      {
        enableHighAccuracy: true,
        timeout: 10000,
        maximumAge: 300000
      }
    )
  }

  // Stop watching location
  stopWatchingLocation() {
    if (this.watchId) {
      navigator.geolocation.clearWatch(this.watchId)
      this.watchId = null
    }
  }

  // Get location-based celestial suggestions
  async getLocationBasedSuggestions(latitude, longitude) {
    try {
      // Get timezone and city info
      const timezoneInfo = await this.getTimezoneInfo(latitude, longitude)
      
      // Get celestial events for this location
      const celestialEvents = await this.getCelestialEventsForLocation(latitude, longitude)
      
      // Get weather conditions
      const weatherConditions = await this.getWeatherConditions(latitude, longitude)
      
      // Get ISS passes
      const issPasses = await this.getISSPasses(latitude, longitude)
      
      // Get planetary visibility
      const planetaryVisibility = await this.getPlanetaryVisibility(latitude, longitude)
      
      return {
        location: {
          latitude,
          longitude,
          timezone: timezoneInfo.timezone,
          city: timezoneInfo.city,
          country: timezoneInfo.country
        },
        suggestions: {
          bestViewingTimes: this.calculateBestViewingTimes(weatherConditions),
          recommendedEvents: celestialEvents.filter(event => event.visibility > 70),
          equipment: this.recommendEquipment(weatherConditions, celestialEvents),
          tips: this.generateViewingTips(latitude, longitude, weatherConditions)
        },
        celestialEvents,
        weatherConditions,
        issPasses,
        planetaryVisibility
      }
    } catch (error) {
      console.error('Error getting location-based suggestions:', error)
      throw error
    }
  }

  // Get timezone information
  async getTimezoneInfo(latitude, longitude) {
    try {
      const response = await fetch(
        `https://api.timezonedb.com/v2.1/get-time-zone?key=${process.env.VITE_TIMEZONE_API_KEY}&format=json&by=position&lat=${latitude}&lng=${longitude}`
      )
      const data = await response.json()
      
      return {
        timezone: data.zoneName,
        city: data.cityName || 'Unknown',
        country: data.countryName || 'Unknown'
      }
    } catch (error) {
      // Fallback to mock data
      return {
        timezone: 'UTC',
        city: 'Unknown',
        country: 'Unknown'
      }
    }
  }

  // Get celestial events for specific location
  async getCelestialEventsForLocation(latitude, longitude) {
    // Mock data - in production, this would call NASA APIs
    const events = [
      {
        name: 'Geminid Meteor Shower',
        date: new Date(Date.now() + 86400000 * 2), // 2 days from now
        type: 'meteor_shower',
        visibility: 85,
        description: 'Peak of the Geminid meteor shower',
        bestViewingTime: '02:00 AM',
        direction: 'Northeast',
        magnitude: 2.0
      },
      {
        name: 'Jupiter Opposition',
        date: new Date(Date.now() + 86400000 * 5), // 5 days from now
        type: 'opposition',
        visibility: 95,
        description: 'Jupiter at its closest approach to Earth',
        bestViewingTime: '08:00 PM',
        direction: 'East',
        magnitude: -2.8
      },
      {
        name: 'Mars Conjunction',
        date: new Date(Date.now() + 86400000 * 7), // 7 days from now
        type: 'conjunction',
        visibility: 75,
        description: 'Mars in conjunction with Venus',
        bestViewingTime: '06:30 PM',
        direction: 'West',
        magnitude: -1.2
      }
    ]

    return events.map(event => ({
      ...event,
      isVisible: this.isEventVisibleAtLocation(event, latitude, longitude),
      viewingTips: this.getViewingTipsForEvent(event, latitude, longitude)
    }))
  }

  // Get weather conditions
  async getWeatherConditions(latitude, longitude) {
    try {
      const response = await fetch(
        `https://api.openweathermap.org/data/2.5/weather?lat=${latitude}&lon=${longitude}&appid=${process.env.VITE_OPENWEATHER_API_KEY}&units=metric`
      )
      const data = await response.json()
      
      return {
        temperature: data.main.temp,
        humidity: data.main.humidity,
        cloudCover: data.clouds.all,
        visibility: data.visibility / 1000, // Convert to km
        windSpeed: data.wind.speed,
        windDirection: data.wind.deg,
        pressure: data.main.pressure,
        uvIndex: data.uvi || 0,
        conditions: data.weather[0].main,
        description: data.weather[0].description
      }
    } catch (error) {
      // Fallback to mock data
      return {
        temperature: 22,
        humidity: 65,
        cloudCover: 15,
        visibility: 10,
        windSpeed: 5.2,
        windDirection: 180,
        pressure: 1013,
        uvIndex: 3,
        conditions: 'Clear',
        description: 'clear sky'
      }
    }
  }

  // Get ISS passes
  async getISSPasses(latitude, longitude) {
    try {
      const response = await fetch(
        `http://api.open-notify.org/iss-pass.json?lat=${latitude}&lon=${longitude}&n=5`
      )
      const data = await response.json()
      
      return data.response.map(pass => ({
        risetime: new Date(pass.risetime * 1000),
        duration: pass.duration,
        maxElevation: pass.maxElevation
      }))
    } catch (error) {
      // Fallback to mock data
      return [
        {
          risetime: new Date(Date.now() + 3600000), // 1 hour from now
          duration: 240, // 4 minutes
          maxElevation: 67
        }
      ]
    }
  }

  // Get planetary visibility
  async getPlanetaryVisibility(latitude, longitude) {
    // Mock data - in production, this would call JPL APIs
    return [
      { name: 'Mars', visibility: 'High', magnitude: -1.2, constellation: 'Aries', riseTime: '18:30', setTime: '06:45' },
      { name: 'Jupiter', visibility: 'High', magnitude: -2.1, constellation: 'Aquarius', riseTime: '19:15', setTime: '07:30' },
      { name: 'Venus', visibility: 'Medium', magnitude: -3.8, constellation: 'Scorpius', riseTime: '16:30', setTime: '20:45' },
      { name: 'Saturn', visibility: 'Low', magnitude: 0.7, constellation: 'Capricornus', riseTime: '20:30', setTime: '08:15' }
    ]
  }

  // Calculate best viewing times based on weather
  calculateBestViewingTimes(weather) {
    const times = []
    
    if (weather.cloudCover < 30) {
      times.push({
        time: 'Evening (6-9 PM)',
        reason: 'Clear skies, planets visible',
        quality: 'Excellent'
      })
    }
    
    if (weather.cloudCover < 50 && weather.humidity < 70) {
      times.push({
        time: 'Late Night (10 PM-2 AM)',
        reason: 'Dark sky, meteor showers visible',
        quality: 'Good'
      })
    }
    
    if (weather.cloudCover < 20) {
      times.push({
        time: 'Early Morning (4-6 AM)',
        reason: 'Crystal clear conditions',
        quality: 'Perfect'
      })
    }
    
    return times
  }

  // Recommend equipment based on conditions
  recommendEquipment(weather, events) {
    const equipment = []
    
    if (weather.cloudCover < 30) {
      equipment.push({
        type: 'Naked Eye',
        reason: 'Clear conditions perfect for naked eye observation',
        priority: 'High'
      })
    }
    
    if (events.some(event => event.type === 'meteor_shower')) {
      equipment.push({
        type: 'Binoculars',
        reason: 'Great for meteor shower observation',
        priority: 'Medium'
      })
    }
    
    if (events.some(event => event.type === 'opposition' || event.type === 'conjunction')) {
      equipment.push({
        type: 'Telescope',
        reason: 'Planetary events require magnification',
        priority: 'High'
      })
    }
    
    return equipment
  }

  // Generate viewing tips
  generateViewingTips(latitude, longitude, weather) {
    const tips = []
    
    if (weather.cloudCover > 50) {
      tips.push('Cloudy conditions - check back in a few hours')
    }
    
    if (weather.humidity > 80) {
      tips.push('High humidity may cause dew on optics')
    }
    
    if (weather.windSpeed > 10) {
      tips.push('Windy conditions - use tripod for stability')
    }
    
    if (weather.visibility < 5) {
      tips.push('Poor visibility due to atmospheric conditions')
    }
    
    // Location-specific tips
    if (latitude > 60) {
      tips.push('High latitude - enjoy extended twilight periods')
    } else if (latitude < -60) {
      tips.push('Southern hemisphere - different constellation patterns')
    }
    
    return tips
  }

  // Check if event is visible at location
  isEventVisibleAtLocation(event, latitude, longitude) {
    // Simple visibility check based on event type and location
    if (event.type === 'meteor_shower') {
      return latitude > -60 && latitude < 60 // Visible in most locations
    }
    
    if (event.type === 'eclipse') {
      // More complex calculation would be needed for actual eclipse paths
      return true
    }
    
    return true // Default to visible
  }

  // Get viewing tips for specific event
  getViewingTipsForEvent(event, latitude, longitude) {
    const tips = []
    
    if (event.type === 'meteor_shower') {
      tips.push('Look away from city lights')
      tips.push('Allow 20 minutes for eyes to adjust to darkness')
      tips.push('Best viewing after midnight')
    }
    
    if (event.type === 'opposition') {
      tips.push('Planet will be brightest and closest to Earth')
      tips.push('Use telescope for best views')
      tips.push('Look for surface features')
    }
    
    if (event.type === 'conjunction') {
      tips.push('Planets will appear close together in sky')
      tips.push('Binoculars recommended')
      tips.push('Look for color differences between planets')
    }
    
    return tips
  }
}

export const locationService = new LocationService()

