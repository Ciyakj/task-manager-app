# Task Manager App

A full-stack task management application with authentication and multi-stage task workflow.

## 🎯 Features

- ✅ User authentication (Login & Register)
- ✅ Create, read, update, and delete tasks
- ✅ Task stages: Todo, In Progress, Done
- ✅ Responsive design (mobile-friendly)
- ✅ Real-time state updates
- ✅ JWT-based authentication
- ✅ Persistent storage with SQLite

## 🏗️ Architecture

### Frontend
- **Framework**: React 18 with Vite
- **Styling**: CSS3 (Responsive Grid Layout)
- **HTTP Client**: Axios
- **Routing**: React Router v6
- **State Management**: React Hooks

### Backend
- **Framework**: Flask (Python)
- **Database**: SQLite with SQLAlchemy ORM
- **Authentication**: JWT tokens
- **CORS**: Enabled for frontend communication

## 🚀 Quick Start

### Prerequisites
- Node.js 16+ (for frontend)
- Python 3.8+ (for backend)

### Frontend Setup

```bash
cd frontend
npm install
npm run dev
```

The frontend will be available at `http://localhost:5173`

### Backend Setup

```bash
cd backend
python -m venv venv
source venv/bin/activate  # On Windows: venv\Scripts\activate
pip install -r requirements.txt
python app.py
```

The backend API will be available at `http://localhost:5000`

## 📝 API Endpoints

### Authentication
- `POST /auth/register` - Register a new user
- `POST /auth/login` - Login user

### Tasks
- `GET /tasks` - Get all user tasks
- `POST /tasks` - Create a new task
- `PUT /tasks/<id>` - Update a task
- `DELETE /tasks/<id>` - Delete a task

## 🔐 Authentication Flow

1. User registers or logs in
2. Backend returns JWT token
3. Token stored in localStorage
4. Token included in all subsequent API requests
5. Backend validates token on protected routes

## 📊 Database Schema

### Users Table
- id (Primary Key)
- username (Unique)
- email (Unique)
- password_hash
- created_at

### Tasks Table
- id (Primary Key)
- user_id (Foreign Key)
- title
- description
- stage (Todo, In Progress, Done)
- created_at
- updated_at

## 🎨 UI/UX Highlights

- **Clean Design**: Modern gradient background with card-based layout
- **Responsive**: Works on desktop, tablet, and mobile
- **Intuitive**: Drag-and-drop alternative with stage menu
- **Loading States**: Visual feedback for async operations
- **Error Handling**: Clear error messages for user actions

## 💾 Technical Decisions & Tradeoffs

### Decisions Made
1. **SQLite Database**: File-based DB for simplicity; no server setup required
2. **JWT Authentication**: Stateless, scalable approach over session-based auth
3. **React + Vite**: Fast development experience with modern tooling
4. **Flask**: Lightweight, perfect for small to medium APIs
5. **CSS Grid Layout**: Native browser support for responsive design

### Tradeoffs
- **No Database Migrations**: Used SQLAlchemy auto-create for rapid prototyping
- **No Real-time Updates**: Polling instead of WebSockets (simpler implementation)
- **File-based DB**: Limited concurrency compared to PostgreSQL
- **Basic Error Handling**: Focused on core functionality over edge cases

## 🚢 Deployment

### Frontend Deployment (Netlify)

```bash
# Build the frontend
cd frontend
npm run build

# Deploy to Netlify
netlify deploy --prod --dir=dist
```

**Live URL**: [Your Netlify URL](https://task-manager-app-ciyakj.netlify.app)

### Backend Deployment (Railway or Render)

**Railway.app**:
```bash
# Connect your Git repo to Railway
# Select Python environment
# Set environment variables (SECRET_KEY)
# Railway automatically deploys on git push
```

**Render.com**:
```bash
# Create new Web Service
# Connect GitHub repository
# Set Python version: 3.8
# Build command: pip install -r requirements.txt
# Start command: python app.py
```

**Environment Variables** (add to deployment platform):
```
SECRET_KEY=your-production-secret-key
```

## 📋 Assumptions

1. **Single Database**: All users share one SQLite database
2. **No Real-time Sync**: Tasks update on page refresh in some scenarios
3. **Basic Validation**: Input validation on frontend and backend
4. **Token Expiry**: JWT tokens expire after 7 days
5. **No Email Verification**: Registration creates account immediately

## 🌐 Live Deployment

**Frontend**: https://task-manager-app-ciyakj.netlify.app  
**Backend API**: https://task-manager-app-production-add5.up.railway.app

### Deployment Info
- **Frontend**: Hosted on Netlify (auto-deploys from GitHub)
- **Backend**: Hosted on Railway (auto-deploys from GitHub, root directory: `backend`)

## 🧪 Testing the App

1. **Register**: Create a new account with email and password
2. **Create Task**: Add a task with title and optional description
3. **Move Task**: Click menu (⋯) to change task stage
4. **Delete Task**: Click menu (⋯) to delete a task
5. **Logout**: Click logout button to return to login screen

## 📦 Project Structure

```
task-manager-app/
├── frontend/
│   ├── src/
│   │   ├── components/        # React components
│   │   ├── pages/            # Page components
│   │   ├── services/         # API calls
│   │   ├── styles/           # CSS files
│   │   ├── App.jsx
│   │   └── main.jsx
│   ├── package.json
│   ├── vite.config.js
│   └── index.html
├── backend/
│   ├── app.py                # Flask application
│   ├── requirements.txt      # Python dependencies
│   ├── .env                  # Environment variables
│   └── .gitignore
└── README.md
```

## 🛠️ Future Enhancements

- [ ] Task categories/tags
- [ ] Due dates and reminders
- [ ] Task priorities
- [ ] Collaborative tasks (sharing)
- [ ] Dark mode
- [ ] Task search and filters
- [ ] Database backups
- [ ] Real-time updates with WebSockets

## 📄 License

This project is open source and available under the MIT License.

