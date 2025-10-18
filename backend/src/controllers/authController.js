const jwt = require('jsonwebtoken')
const { validationResult } = require('express-validator')
const User = require('../models/User')
const { generateToken } = require('../utils/jwt')
const nodemailer = require('nodemailer')

const authController = {
  // Email transporter setup
  createEmailTransporter: () => {
    return nodemailer.createTransporter({
      service: process.env.EMAIL_SERVICE || 'gmail',
      auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS
      }
    })
  },

  // Send welcome email
  sendWelcomeEmail: async (userEmail, userName) => {
    try {
      const transporter = authController.createEmailTransporter()
      
      const mailOptions = {
        from: process.env.EMAIL_USER,
        to: userEmail,
        subject: 'Welcome to AkaashSetu - Your Cosmic Journey Begins! 🌌',
        html: `
          <div style="font-family: 'Exo 2', sans-serif; background: linear-gradient(135deg, #0a0b1e 0%, #1a1b2e 50%, #16213e 100%); color: white; padding: 40px; border-radius: 15px;">
            <div style="text-align: center; margin-bottom: 30px;">
              <h1 style="color: #00d4ff; font-size: 2.5em; margin: 0;">Welcome to AkaashSetu</h1>
              <p style="color: #8b5cf6; font-size: 1.2em; margin: 10px 0;">The Bridge to the Sky</p>
            </div>
            
            <div style="background: rgba(26, 27, 46, 0.5); padding: 30px; border-radius: 10px; margin: 20px 0;">
              <h2 style="color: #00d4ff;">Dear ${userName},</h2>
              <p style="font-size: 1.1em; line-height: 1.6;">
                Welcome to your cosmic journey! 🌟 You've just joined thousands of stargazers, astronomers, 
                and space enthusiasts who use AkaashSetu to explore the wonders of the night sky.
              </p>
              
              <h3 style="color: #8b5cf6; margin-top: 25px;">What you can do now:</h3>
              <ul style="font-size: 1.1em; line-height: 1.8;">
                <li>🌙 Track moon phases and planetary positions</li>
                <li>🛰️ Get ISS pass predictions for your location</li>
                <li>☄️ Discover upcoming meteor showers and eclipses</li>
                <li>🗺️ Explore our interactive 3D sky map</li>
                <li>🌍 Get personalized celestial event recommendations</li>
                <li>📱 Set reminders for astronomical events</li>
              </ul>
            </div>
            
            <div style="text-align: center; margin-top: 30px;">
              <a href="${process.env.FRONTEND_URL || 'http://localhost:5173'}" 
                 style="background: linear-gradient(45deg, #00d4ff, #8b5cf6); color: white; padding: 15px 30px; text-decoration: none; border-radius: 25px; font-weight: bold; display: inline-block;">
                Start Exploring the Cosmos
              </a>
            </div>
            
            <div style="text-align: center; margin-top: 30px; color: #666;">
              <p>Clear skies and happy stargazing! ✨</p>
              <p><em>The AkaashSetu Team</em></p>
            </div>
          </div>
        `
      }

      await transporter.sendMail(mailOptions)
      console.log(`Welcome email sent to ${userEmail}`)
    } catch (error) {
      console.error('Error sending welcome email:', error)
      // Don't throw error - registration should still succeed even if email fails
    }
  },

  // Register new user
  register: async (req, res) => {
    try {
      const errors = validationResult(req)
      if (!errors.isEmpty()) {
        return res.status(400).json({
          message: 'Validation failed',
          errors: errors.array()
        })
      }

      const { name, email, password } = req.body

      // Check if user already exists
      const existingUser = await User.findOne({ email })
      if (existingUser) {
        return res.status(400).json({ message: 'User already exists with this email' })
      }

      // Create new user
      const user = new User({
        name,
        email,
        password
      })

      await user.save()

      // Send welcome email (async, don't wait for it)
      authController.sendWelcomeEmail(user.email, user.name)

      // Generate JWT token
      const token = generateToken(user._id)

      res.status(201).json({
        message: 'User registered successfully',
        user: user.toJSON(),
        token
      })
    } catch (error) {
      console.error('Registration error:', error)
      res.status(500).json({ message: 'Server error during registration' })
    }
  },

  // Login user
  login: async (req, res) => {
    try {
      const errors = validationResult(req)
      if (!errors.isEmpty()) {
        return res.status(400).json({
          message: 'Validation failed',
          errors: errors.array()
        })
      }

      const { email, password } = req.body

      // Find user by email
      const user = await User.findOne({ email })
      if (!user) {
        return res.status(401).json({ message: 'Invalid credentials' })
      }

      // Check if account is active
      if (!user.isActive) {
        return res.status(401).json({ message: 'Account is deactivated' })
      }

      // Check password
      const isPasswordValid = await user.comparePassword(password)
      if (!isPasswordValid) {
        return res.status(401).json({ message: 'Invalid credentials' })
      }

      // Update last login
      user.lastLogin = new Date()
      await user.save()

      // Generate JWT token
      const token = generateToken(user._id)

      res.json({
        message: 'Login successful',
        user: user.toJSON(),
        token
      })
    } catch (error) {
      console.error('Login error:', error)
      res.status(500).json({ message: 'Server error during login' })
    }
  },

  // Google OAuth callback
  googleCallback: async (req, res) => {
    try {
      const { user } = req

      if (!user) {
        return res.status(400).json({ message: 'Google authentication failed' })
      }

      // Generate JWT token
      const token = generateToken(user._id)

      res.json({
        message: 'Google login successful',
        user: user.toJSON(),
        token
      })
    } catch (error) {
      console.error('Google callback error:', error)
      res.status(500).json({ message: 'Server error during Google authentication' })
    }
  },

  // Get current user profile
  getProfile: async (req, res) => {
    try {
      res.json({
        user: req.user.toJSON()
      })
    } catch (error) {
      console.error('Get profile error:', error)
      res.status(500).json({ message: 'Server error' })
    }
  },

  // Update user profile
  updateProfile: async (req, res) => {
    try {
      const { name, location, preferences } = req.body
      const userId = req.user._id

      const updateData = {}
      if (name) updateData.name = name
      if (location) updateData.location = location
      if (preferences) updateData.preferences = { ...req.user.preferences, ...preferences }

      const user = await User.findByIdAndUpdate(
        userId,
        updateData,
        { new: true, runValidators: true }
      ).select('-password')

      res.json({
        message: 'Profile updated successfully',
        user: user.toJSON()
      })
    } catch (error) {
      console.error('Update profile error:', error)
      res.status(500).json({ message: 'Server error during profile update' })
    }
  },

  // Forgot password
  forgotPassword: async (req, res) => {
    try {
      const { email } = req.body

      const user = await User.findOne({ email })
      if (!user) {
        return res.status(404).json({ message: 'User not found' })
      }

      // Generate reset token (in a real app, you'd send this via email)
      const resetToken = jwt.sign(
        { userId: user._id },
        process.env.JWT_SECRET,
        { expiresIn: '1h' }
      )

      user.passwordResetToken = resetToken
      user.passwordResetExpires = new Date(Date.now() + 3600000) // 1 hour
      await user.save()

      // TODO: Send email with reset token
      console.log('Password reset token:', resetToken)

      res.json({
        message: 'Password reset instructions sent to your email'
      })
    } catch (error) {
      console.error('Forgot password error:', error)
      res.status(500).json({ message: 'Server error' })
    }
  },

  // Reset password
  resetPassword: async (req, res) => {
    try {
      const { token, newPassword } = req.body

      const decoded = jwt.verify(token, process.env.JWT_SECRET)
      const user = await User.findOne({
        _id: decoded.userId,
        passwordResetToken: token,
        passwordResetExpires: { $gt: new Date() }
      })

      if (!user) {
        return res.status(400).json({ message: 'Invalid or expired reset token' })
      }

      user.password = newPassword
      user.passwordResetToken = undefined
      user.passwordResetExpires = undefined
      await user.save()

      res.json({
        message: 'Password reset successfully'
      })
    } catch (error) {
      console.error('Reset password error:', error)
      res.status(500).json({ message: 'Server error' })
    }
  },

  // Logout (client-side token removal)
  logout: async (req, res) => {
    res.json({
      message: 'Logged out successfully'
    })
  }
}

module.exports = authController

