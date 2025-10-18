// Weather Service
const OPENWEATHER_API_KEY = import.meta.env.VITE_OPENWEATHER_API_KEY || 'your_api_key_here'
const OPENWEATHER_BASE_URL = 'https://api.openweathermap.org/data/2.5'

class WeatherService {
  async getCurrentWeather(latitude, longitude) {
    try {
      // Mock data for now - in production, this would fetch from OpenWeatherMap
      return {
        temperature: 22,
        humidity: 65,
        cloudCover: 15,
        visibility: 10,
        windSpeed: 5.2,
        windDirection: 180,
        pressure: 1013,
        uvIndex: 3,
        lightPollution: 'Low',
        skyQuality: 'Excellent',
        conditions: {
          main: 'Clear',
          description: 'clear sky',
          icon: '01d'
        }
      }
    } catch (error) {
      console.error('Error fetching weather data:', error)
      throw new Error('Failed to fetch weather data')
    }
  }

  async getWeatherForecast(latitude, longitude, days = 5) {
    try {
      const response = await fetch(
        `${OPENWEATHER_BASE_URL}/forecast?lat=${latitude}&lon=${longitude}&appid=${OPENWEATHER_API_KEY}&units=metric`
      )
      
      if (!response.ok) {
        throw new Error('Failed to fetch weather forecast')
      }

      return await response.json()
    } catch (error) {
      console.error('Error fetching weather forecast:', error)
      throw new Error('Failed to fetch weather forecast')
    }
  }

  async getAstronomicalData(latitude, longitude) {
    try {
      // This would integrate with OpenWeatherMap's One Call API for astronomical data
      const response = await fetch(
        `${OPENWEATHER_BASE_URL}/onecall?lat=${latitude}&lon=${longitude}&exclude=minutely,hourly,daily&appid=${OPENWEATHER_API_KEY}`
      )
      
      if (!response.ok) {
        throw new Error('Failed to fetch astronomical data')
      }

      return await response.json()
    } catch (error) {
      console.error('Error fetching astronomical data:', error)
      throw new Error('Failed to fetch astronomical data')
    }
  }

  calculateVisibilityScore(weatherData) {
    const { cloudCover, visibility, humidity, windSpeed } = weatherData
    
    // Simple visibility scoring algorithm
    let score = 100
    
    // Reduce score based on cloud cover
    score -= cloudCover * 0.5
    
    // Reduce score based on poor visibility
    if (visibility < 5) score -= 20
    else if (visibility < 10) score -= 10
    
    // Reduce score based on high humidity
    if (humidity > 80) score -= 15
    else if (humidity > 60) score -= 5
    
    // Reduce score based on high wind speed
    if (windSpeed > 15) score -= 10
    else if (windSpeed > 10) score -= 5
    
    return Math.max(0, Math.min(100, score))
  }

  getVisibilityEmoji(score) {
    if (score >= 90) return '🌕'
    if (score >= 75) return '🌖'
    if (score >= 60) return '🌗'
    if (score >= 45) return '🌘'
    if (score >= 30) return '☁️'
    return '🌧️'
  }

  getVisibilityText(score) {
    if (score >= 90) return 'Perfect visibility'
    if (score >= 75) return 'Excellent visibility'
    if (score >= 60) return 'Good visibility'
    if (score >= 45) return 'Fair visibility'
    if (score >= 30) return 'Poor visibility'
    return 'Very poor visibility'
  }
}

export const weatherService = new WeatherService()


