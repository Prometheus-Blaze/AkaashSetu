// Celestial Events Service
const NASA_API_KEY = import.meta.env.VITE_NASA_API_KEY || 'DEMO_KEY'
const NASA_BASE_URL = 'https://api.nasa.gov'

class CelestialService {
  async getTodayHighlights() {
    try {
      // Mock data for now - in production, this would fetch from NASA APIs
      return {
        moonPhase: {
          phase: 'Full Moon',
          illumination: 98,
          icon: '🌕'
        },
        issPass: {
          nextPass: '2024-12-18T20:45:00Z',
          duration: 4,
          maxElevation: 67
        },
        visiblePlanets: [
          { name: 'Mars', visibility: 'High', magnitude: -1.2, icon: '🔴' },
          { name: 'Jupiter', visibility: 'High', magnitude: -2.1, icon: '🟠' },
          { name: 'Venus', visibility: 'Medium', magnitude: -3.8, icon: '🟡' },
          { name: 'Saturn', visibility: 'Low', magnitude: 0.7, icon: '🟤' },
        ],
        upcomingEvents: [
          {
            name: 'Geminid Meteor Shower',
            date: '2024-12-13T02:00:00Z',
            type: 'meteor_shower',
            visibility: 85,
            description: 'Peak of the Geminid meteor shower'
          },
          {
            name: 'Total Lunar Eclipse',
            date: '2024-12-20T22:30:00Z',
            type: 'eclipse',
            visibility: 90,
            description: 'Total lunar eclipse visible in North America'
          },
          {
            name: 'Jupiter-Saturn Conjunction',
            date: '2024-12-25T18:45:00Z',
            type: 'conjunction',
            visibility: 75,
            description: 'Close approach of Jupiter and Saturn'
          }
        ]
      }
    } catch (error) {
      console.error('Error fetching celestial data:', error)
      throw new Error('Failed to fetch celestial data')
    }
  }

  async getCelestialEvents(startDate, endDate) {
    try {
      // This would integrate with NASA's Near Earth Object API and other sources
      const response = await fetch(
        `${NASA_BASE_URL}/neo/rest/v1/feed?start_date=${startDate}&end_date=${endDate}&api_key=${NASA_API_KEY}`
      )
      
      if (!response.ok) {
        throw new Error('Failed to fetch celestial events')
      }

      return await response.json()
    } catch (error) {
      console.error('Error fetching celestial events:', error)
      throw new Error('Failed to fetch celestial events')
    }
  }

  async getAstronomyPictureOfTheDay() {
    try {
      const response = await fetch(
        `${NASA_BASE_URL}/planetary/apod?api_key=${NASA_API_KEY}`
      )
      
      if (!response.ok) {
        throw new Error('Failed to fetch APOD')
      }

      return await response.json()
    } catch (error) {
      console.error('Error fetching APOD:', error)
      throw new Error('Failed to fetch astronomy picture of the day')
    }
  }

  async getPlanetaryPositions(date) {
    try {
      // This would integrate with JPL's Horizons API
      // For now, return mock data
      return {
        planets: [
          {
            name: 'Mercury',
            rightAscension: '18h 45m',
            declination: '-23° 12\'',
            magnitude: -0.2,
            constellation: 'Sagittarius'
          },
          {
            name: 'Venus',
            rightAscension: '16h 30m',
            declination: '-20° 45\'',
            magnitude: -3.8,
            constellation: 'Scorpius'
          },
          {
            name: 'Mars',
            rightAscension: '02h 15m',
            declination: '+12° 30\'',
            magnitude: -1.2,
            constellation: 'Aries'
          },
          {
            name: 'Jupiter',
            rightAscension: '22h 45m',
            declination: '-08° 15\'',
            magnitude: -2.1,
            constellation: 'Aquarius'
          },
          {
            name: 'Saturn',
            rightAscension: '20h 30m',
            declination: '-19° 45\'',
            magnitude: 0.7,
            constellation: 'Capricornus'
          }
        ]
      }
    } catch (error) {
      console.error('Error fetching planetary positions:', error)
      throw new Error('Failed to fetch planetary positions')
    }
  }

  async getISSPasses(latitude, longitude, altitude = 0, days = 10) {
    try {
      // This would integrate with Open Notify API
      const response = await fetch(
        `http://api.open-notify.org/iss-pass.json?lat=${latitude}&lon=${longitude}&alt=${altitude}&n=${days}`
      )
      
      if (!response.ok) {
        throw new Error('Failed to fetch ISS passes')
      }

      return await response.json()
    } catch (error) {
      console.error('Error fetching ISS passes:', error)
      throw new Error('Failed to fetch ISS passes')
    }
  }
}

export const celestialService = new CelestialService()


