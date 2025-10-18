// Authentication Service
const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api'

class AuthService {
  async login(email, password) {
    try {
      const response = await fetch(`${API_BASE_URL}/auth/login`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ email, password }),
      })

      if (!response.ok) {
        const error = await response.json()
        throw new Error(error.message || 'Login failed')
      }

      return await response.json()
    } catch (error) {
      throw new Error(error.message || 'Login failed')
    }
  }

  async register(userData) {
    try {
      const response = await fetch(`${API_BASE_URL}/auth/register`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(userData),
      })

      if (!response.ok) {
        const error = await response.json()
        throw new Error(error.message || 'Registration failed')
      }

      return await response.json()
    } catch (error) {
      throw new Error(error.message || 'Registration failed')
    }
  }

  async googleLogin() {
    try {
      // This would integrate with Google OAuth
      // For now, return a mock response
      return {
        user: { id: '1', name: 'Google User', email: 'user@gmail.com' },
        token: 'mock-google-token'
      }
    } catch (error) {
      throw new Error('Google login failed')
    }
  }

  async verifyToken(token) {
    try {
      const response = await fetch(`${API_BASE_URL}/auth/verify`, {
        method: 'GET',
        headers: {
          'Authorization': `Bearer ${token}`,
        },
      })

      if (!response.ok) {
        throw new Error('Token verification failed')
      }

      return await response.json()
    } catch (error) {
      throw new Error('Token verification failed')
    }
  }

  async forgotPassword(email) {
    try {
      const response = await fetch(`${API_BASE_URL}/auth/forgot-password`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ email }),
      })

      if (!response.ok) {
        const error = await response.json()
        throw new Error(error.message || 'Password reset failed')
      }

      return await response.json()
    } catch (error) {
      throw new Error(error.message || 'Password reset failed')
    }
  }
}

export const authService = new AuthService()


