# MindTrack - Personal Wellness & Habit Tracker

A comprehensive MERN stack application for tracking personal wellness, habits, moods, and goals with AI-powered insights and social features.

## 🌟 Features

### Core Functionality
- **Habit Tracking**: Create, manage, and track daily habits with streak counting
- **Mood Tracking**: Record and analyze emotional well-being patterns
- **Goal Management**: Set and track progress toward personal goals
- **Analytics Dashboard**: Comprehensive insights and trend analysis
- **Calendar View**: Visual representation of habits and mood patterns

### Advanced Features
- **AI-Powered Insights**: Personalized recommendations and habit suggestions
- **Social Features**: Connect with friends, share progress, and compete on leaderboards
- **Motivational System**: Streak rewards, motivational messages, and achievement tracking
- **Smart Analytics**: Correlation analysis between habits, moods, and goals
- **Responsive Design**: Beautiful, modern UI that works on all devices

## 🚀 Tech Stack

### Backend
- **Node.js** with Express.js
- **MongoDB** with Mongoose ODM
- **JWT** for authentication
- **bcryptjs** for password hashing
- **Express Validator** for input validation
- **Node-cron** for scheduled tasks

### Frontend
- **React 18** with functional components and hooks
- **React Router** for navigation
- **React Query** for state management and caching
- **React Hook Form** for form handling
- **Tailwind CSS** for styling
- **Chart.js** for data visualization
- **Lucide React** for icons

## 📁 Project Structure

```
mindtrack/
├── backend/
│   ├── models/           # Database models
│   ├── routes/           # API routes
│   ├── middleware/       # Custom middleware
│   └── server.js         # Express server
├── frontend/
│   ├── src/
│   │   ├── components/   # Reusable components
│   │   ├── pages/        # Page components
│   │   ├── contexts/     # React contexts
│   │   ├── hooks/        # Custom hooks
│   │   ├── services/     # API services
│   │   └── App.js        # Main app component
│   └── public/           # Static assets
└── package.json          # Root package.json
```

## 🛠️ Installation & Setup

### Prerequisites
- Node.js (v16 or higher)
- MongoDB (local or cloud)
- npm or yarn

### Backend Setup

1. Navigate to the backend directory:
```bash
cd backend
```

2. Install dependencies:
```bash
npm install
```

3. Create environment file:
```bash
cp env.example .env
```

4. Configure environment variables in `.env`:
```env
NODE_ENV=development
PORT=5000
MONGODB_URI=mongodb://localhost:27017/mindtrack
JWT_SECRET=your_jwt_secret_key_here
JWT_EXPIRE=7d
```

5. Start the backend server:
```bash
npm run dev
```

### Frontend Setup

1. Navigate to the frontend directory:
```bash
cd frontend
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm start
```

### Quick Start (Both Services)

From the root directory:
```bash
npm run install-all  # Install all dependencies
npm run dev         # Start both backend and frontend
```

## 📊 Database Models

### User Model
- Personal information and preferences
- Social connections and friend requests
- User statistics and achievements

### Habit Model
- Habit details and configuration
- Completion tracking and streaks
- Reminder settings and milestones

### Mood Model
- Mood ratings and energy levels
- Sleep and stress tracking
- Activity tags and notes

### Goal Model
- Goal definition and progress tracking
- Milestones and deadlines
- Social sharing settings

## 🔌 API Endpoints

### Authentication
- `POST /api/auth/register` - User registration
- `POST /api/auth/login` - User login
- `GET /api/auth/me` - Get current user
- `PUT /api/auth/profile` - Update profile
- `POST /api/auth/change-password` - Change password

### Habits
- `GET /api/habits` - Get all habits
- `POST /api/habits` - Create habit
- `PUT /api/habits/:id` - Update habit
- `DELETE /api/habits/:id` - Delete habit
- `POST /api/habits/:id/complete` - Mark as completed
- `GET /api/habits/:id/analytics` - Get habit analytics

### Moods
- `GET /api/moods` - Get mood entries
- `POST /api/moods` - Create mood entry
- `PUT /api/moods/:id` - Update mood entry
- `DELETE /api/moods/:id` - Delete mood entry
- `GET /api/moods/analytics/trends` - Get mood trends

### Goals
- `GET /api/goals` - Get all goals
- `POST /api/goals` - Create goal
- `PUT /api/goals/:id` - Update goal
- `POST /api/goals/:id/progress` - Update progress
- `GET /api/goals/:id/analytics` - Get goal analytics

### Analytics
- `GET /api/analytics/dashboard` - Dashboard analytics
- `GET /api/analytics/trends` - Trend analysis
- `GET /api/analytics/insights` - AI insights

### Social
- `GET /api/social/friends` - Get friends
- `POST /api/social/friends/request` - Send friend request
- `GET /api/social/leaderboard` - Get leaderboard
- `POST /api/social/share` - Share progress

### AI Features
- `GET /api/ai/suggestions` - Get habit suggestions
- `POST /api/ai/analyze` - Analyze user data
- `GET /api/ai/motivation` - Get motivational messages

## 🎨 Key Features

### Dashboard
- Real-time habit completion tracking
- Mood tracking with visual indicators
- Goal progress overview
- Weekly progress charts
- Motivational messages and insights

### Habit Management
- Create habits with custom icons and colors
- Set frequency (daily, weekly, monthly)
- Configure reminders and notifications
- Track streaks and completion rates
- Analytics and insights per habit

### Mood Tracking
- 5-point mood scale (very sad to very happy)
- Energy and stress level tracking
- Sleep quality monitoring
- Activity and weather logging
- Mood pattern analysis

### Goal Setting
- SMART goal creation
- Progress tracking with milestones
- Deadline management
- Category organization
- Social sharing options

### Analytics & Insights
- Comprehensive dashboard analytics
- Trend analysis and correlations
- AI-powered recommendations
- Habit suggestion engine
- Progress visualization

### Social Features
- Friend connections and requests
- Progress sharing and leaderboards
- Social motivation and support
- Achievement celebrations

## 🔧 Configuration

### Environment Variables

#### Backend (.env)
```env
NODE_ENV=development
PORT=5000
MONGODB_URI=mongodb://localhost:27017/mindtrack
JWT_SECRET=your_jwt_secret_key_here
JWT_EXPIRE=7d
EMAIL_HOST=smtp.gmail.com
EMAIL_PORT=587
EMAIL_USER=your_email@gmail.com
EMAIL_PASS=your_app_password
OPENAI_API_KEY=your_openai_api_key_here
```

#### Frontend
- Create `.env` file in frontend directory:
```env
REACT_APP_API_URL=http://localhost:5000/api
```

## 🚀 Deployment

### Backend Deployment
1. Set up MongoDB Atlas or local MongoDB
2. Configure environment variables
3. Deploy to Heroku, Railway, or similar platform

### Frontend Deployment
1. Build the React app: `npm run build`
2. Deploy to Vercel, Netlify, or similar platform
3. Update API URL in environment variables

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## 📝 License

This project is licensed under the MIT License.

## 🆘 Support

For support and questions:
- Create an issue in the repository
- Check the documentation
- Review the API endpoints

## 🔮 Future Enhancements

- Mobile app development (React Native)
- Advanced AI features with OpenAI integration
- Team and group challenges
- Integration with fitness trackers
- Advanced analytics
- Gamification elements
- Export and backup features
- Multi-language support

---

**Built with ❤️ using the MERN stack**
