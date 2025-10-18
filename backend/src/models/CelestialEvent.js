const mongoose = require('mongoose')

const celestialEventSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, 'Event name is required'],
    trim: true
  },
  description: {
    type: String,
    required: [true, 'Event description is required']
  },
  type: {
    type: String,
    required: [true, 'Event type is required'],
    enum: [
      'eclipse',
      'meteor_shower',
      'conjunction',
      'opposition',
      'transit',
      'occultation',
      'comet',
      'aurora',
      'iss_pass',
      'other'
    ]
  },
  startDate: {
    type: Date,
    required: [true, 'Start date is required']
  },
  endDate: {
    type: Date,
    required: [true, 'End date is required']
  },
  peakDate: {
    type: Date,
    required: function() {
      return this.type === 'meteor_shower' || this.type === 'eclipse'
    }
  },
  duration: {
    type: Number, // in minutes
    required: function() {
      return this.type === 'iss_pass' || this.type === 'eclipse'
    }
  },
  magnitude: {
    type: Number,
    min: -30,
    max: 30
  },
  visibility: {
    global: {
      type: Boolean,
      default: false
    },
    regions: [{
      name: String,
      latitude: Number,
      longitude: Number,
      visibility: {
        type: String,
        enum: ['excellent', 'good', 'fair', 'poor', 'not_visible'],
        default: 'fair'
      }
    }]
  },
  celestialObjects: [{
    name: String,
    type: {
      type: String,
      enum: ['planet', 'moon', 'star', 'comet', 'asteroid', 'satellite']
    },
    magnitude: Number
  }],
  weatherDependency: {
    type: String,
    enum: ['high', 'medium', 'low'],
    default: 'medium'
  },
  viewingTips: [String],
  equipment: [{
    type: String,
    enum: ['naked_eye', 'binoculars', 'telescope', 'camera'],
    required: true
  }],
  images: [{
    url: String,
    caption: String,
    credit: String
  }],
  sources: [{
    name: String,
    url: String
  }],
  isRecurring: {
    type: Boolean,
    default: false
  },
  recurrencePattern: {
    type: String,
    enum: ['daily', 'weekly', 'monthly', 'yearly', 'custom']
  },
  tags: [String],
  popularity: {
    type: Number,
    default: 0,
    min: 0
  },
  isActive: {
    type: Boolean,
    default: true
  }
}, {
  timestamps: true
})

// Indexes for better query performance
celestialEventSchema.index({ startDate: 1, endDate: 1 })
celestialEventSchema.index({ type: 1 })
celestialEventSchema.index({ 'visibility.global': 1 })
celestialEventSchema.index({ tags: 1 })
celestialEventSchema.index({ popularity: -1 })

// Virtual for event status
celestialEventSchema.virtual('status').get(function() {
  const now = new Date()
  if (now < this.startDate) return 'upcoming'
  if (now >= this.startDate && now <= this.endDate) return 'ongoing'
  return 'past'
})

// Method to check if event is visible in a region
celestialEventSchema.methods.isVisibleInRegion = function(latitude, longitude) {
  if (this.visibility.global) return true
  
  return this.visibility.regions.some(region => {
    const distance = this.calculateDistance(
      latitude, longitude,
      region.latitude, region.longitude
    )
    return distance <= 1000 // Within 1000km
  })
}

// Helper method to calculate distance between coordinates
celestialEventSchema.methods.calculateDistance = function(lat1, lon1, lat2, lon2) {
  const R = 6371 // Earth's radius in kilometers
  const dLat = (lat2 - lat1) * Math.PI / 180
  const dLon = (lon2 - lon1) * Math.PI / 180
  const a = Math.sin(dLat/2) * Math.sin(dLat/2) +
    Math.cos(lat1 * Math.PI / 180) * Math.cos(lat2 * Math.PI / 180) *
    Math.sin(dLon/2) * Math.sin(dLon/2)
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1-a))
  return R * c
}

module.exports = mongoose.model('CelestialEvent', celestialEventSchema)


