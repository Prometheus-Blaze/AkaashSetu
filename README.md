# AkaashSetu - The Bridge to the Sky 🌌

A complete dark-themed celestial forecasting and observation web application designed to help astronomy enthusiasts, students, and everyday users explore and predict celestial events like eclipses, meteor showers, ISS passes, and planetary alignments — personalized by their location and viewing conditions.

## 🧩 Tech Stack

### Frontend
- **React** + **Vite** - Modern React development
- **TailwindCSS** - Utility-first CSS framework
- **Framer Motion** - Smooth animations and transitions
- **React Router** - Client-side routing
- **Axios** - HTTP client for API calls

### Backend
- **Node.js** + **Express** - Server framework
- **MongoDB** + **Mongoose** - Database and ODM
- **JWT** - Authentication tokens
- **Passport.js** - Authentication middleware
- **Express Validator** - Input validation

### External APIs
- **NASA JPL** - Celestial events and astronomical data
- **OpenWeatherMap** - Weather conditions and sky visibility
- **GeoNames** - Location and timezone data
- **Google OAuth** - Social authentication

## 🌌 Core Features

### ✅ Implemented
- [x] Project structure setup
- [x] Dark-themed UI with celestial design
- [x] Responsive navigation with animated stars
- [x] User authentication system (JWT + Google OAuth)
- [x] Home dashboard with celestial highlights
- [x] Backend API structure
- [x] Database models (User, CelestialEvent)
- [x] Authentication middleware

### 🚧 In Development
- [ ] Interactive 3D Sky Map
- [ ] Celestial Events Explorer
- [ ] ML-based Visibility Predictor
- [ ] Community SkyFeed
- [ ] Learning Hub with SetuBot AI
- [ ] Notification System
- [ ] User Settings & Preferences

## 🚀 Getting Started

### Prerequisites
- Node.js (v16 or higher)
- MongoDB (local or cloud)
- API keys for external services

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd AkaashSetu
   ```

2. **Install frontend dependencies**
   ```bash
   cd frontend
   npm install
   ```

3. **Install backend dependencies**
   ```bash
   cd ../backend
   npm install
   ```

4. **Environment Setup**
   ```bash
   # Copy environment template
   cp backend/.env.example backend/.env
   
   # Edit backend/.env with your configuration
   ```

5. **Start the development servers**
   ```bash
   # Terminal 1 - Backend
   cd backend
   npm run dev
   
   # Terminal 2 - Frontend
   cd frontend
   npm run dev
   ```

6. **Access the application**
   - Frontend: http://localhost:5173
   - Backend API: http://localhost:5000

## 🎨 Design System

### Color Palette
- **Space Black**: `#0a0b1e` - Primary background
- **Space Dark**: `#1a1b2e` - Secondary background
- **Space Blue**: `#16213e` - Accent background
- **Electric Blue**: `#00d4ff` - Primary accent
- **Space Violet**: `#8b5cf6` - Secondary accent
- **Celestial Gold**: `#fbbf24` - Highlight color

### Typography
- **Primary Font**: Exo 2 (Google Fonts)
- **Secondary Font**: Space Grotesk (Google Fonts)

### Components
- **Cards**: Glass-morphism effect with backdrop blur
- **Buttons**: Gradient backgrounds with hover animations
- **Navigation**: Fixed header with animated star background
- **Animations**: Smooth transitions using Framer Motion

## 📁 Project Structure

```
AkaashSetu/
├── frontend/                 # React frontend application
│   ├── src/
│   │   ├── components/       # Reusable UI components
│   │   ├── pages/           # Route components
│   │   ├── contexts/        # React contexts
│   │   ├── hooks/           # Custom hooks
│   │   ├── services/        # API service layers
│   │   └── utils/           # Utility functions
│   └── package.json
├── backend/                  # Node.js backend API
│   ├── src/
│   │   ├── controllers/     # Route controllers
│   │   ├── models/          # Mongoose models
│   │   ├── routes/          # Express routes
│   │   ├── middleware/      # Custom middleware
│   │   ├── services/        # Business logic
│   │   ├── utils/           # Utility functions
│   │   └── config/          # Configuration files
│   └── package.json
└── README.md
```

## 🔧 API Endpoints

### Authentication
- `POST /api/auth/register` - User registration
- `POST /api/auth/login` - User login
- `POST /api/auth/google` - Google OAuth
- `GET /api/auth/profile` - Get user profile
- `PUT /api/auth/profile` - Update user profile

### Celestial Events
- `GET /api/celestial/events` - Get celestial events
- `GET /api/celestial/planets` - Get planetary positions
- `GET /api/celestial/iss-passes` - Get ISS pass predictions

### Weather
- `GET /api/weather/current` - Current weather conditions
- `GET /api/weather/forecast` - Weather forecast
- `GET /api/weather/visibility` - Sky visibility prediction

## 🌟 Key Features

### Home Dashboard
- Dynamic night-sky background with animated stars
- Today's celestial highlights (moon phase, ISS flyby, visible planets)
- Sky conditions overview (weather, cloud density, light pollution)
- Quick action buttons for navigation

### Interactive Sky Map
- 3D star map using React Three Fiber
- Constellation overlays and planetary positions
- Event markers with time and direction indicators
- "Locate in Sky" compass directions for stargazing

### Event Explorer
- Timeline and calendar view of upcoming celestial events
- Event details with visibility scores and recommendations
- AI-powered viewing location suggestions
- Save events and set reminders

### Visibility Predictor
- ML model analyzing local weather and conditions
- Confidence scoring for event visibility
- Emoji-based summary (🌕 Perfect visibility, ☁️ Cloudy chances)
- Personalized recommendations based on location

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- NASA for providing astronomical data APIs
- OpenWeatherMap for weather data
- The astronomy community for inspiration and feedback

---

**AkaashSetu – Bridging humanity and the cosmos.** 🌌✨


