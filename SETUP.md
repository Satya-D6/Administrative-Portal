# Setup & Deployment Guide

## 🚀 Quick Start (5 minutes)

### 1. Initial Setup

```bash
cd "Administrative Portal"

# Install all dependencies
npm run install-all

# Copy environment template
cp .env.example .env
```

### 2. Edit .env File

```env
# Database
MONGODB_URI=mongodb://localhost:27017/admin-portal

# Server Configuration
PORT=5000
NODE_ENV=development

# Security
JWT_SECRET=your-secure-random-key-here-min-32-chars

# AI Services
OPENAI_API_KEY=sk-your-openai-key-here

# Optional: ServiceNow
SERVICENOW_URL=https://your-instance.service-now.com
SERVICENOW_USERNAME=admin
SERVICENOW_PASSWORD=your-password
```

### 3. Start MongoDB

**Windows (PowerShell):**
```powershell
# If MongoDB is installed
mongod

# Or using MongoDB Compass/Atlas
# Configure MongoDB Atlas connection in .env
```

**macOS:**
```bash
brew services start mongodb-community
```

**Linux:**
```bash
sudo systemctl start mongod
```

### 4. Start Development Servers

**Terminal 1 - Backend:**
```bash
npm run server
# Server running at http://localhost:5000
```

**Terminal 2 - Frontend:**
```bash
npm run client
# Frontend running at http://localhost:3000
```

## 🔑 Create Admin Accounts

### Option 1: Using MongoDB Shell

```bash
mongosh

# Switch to database
use admin-portal

# Create Certificate Admin
db.admins.insertOne({
  fullName: "Certificate Administrator",
  email: "cert.admin@university.edu",
  password: "$2a$10$NQFQQl.O.YGDCyDJXQPnzOE4J8v1JqFt5xH3M5K8KpH2K8q9q9q9q",
  department: "Certificate",
  role: "admin",
  isActive: true,
  lastLogin: null,
  createdAt: new Date()
})

# Create Exam Cell Admin
db.admins.insertOne({
  fullName: "Exam Cell Administrator",
  email: "exam.admin@university.edu",
  password: "$2a$10$NQFQQl.O.YGDCyDJXQPnzOE4J8v1JqFt5xH3M5K8KpH2K8q9q9q9q",
  department: "Exam Cell",
  role: "admin",
  isActive: true,
  lastLogin: null,
  createdAt: new Date()
})

# Add more departments as needed...
```

**Note:** The password hash above is for "demo123". Generate your own:
```bash
# Using Node.js
node -e "require('bcryptjs').hash('demo123', 10).then(h => console.log(h))"
```

### Option 2: Via API Endpoint

```bash
# Start the server first
npm run server

# In another terminal, use curl or Postman
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "fullName": "Certificate Admin",
    "email": "cert.admin@university.edu",
    "password": "demo123",
    "department": "Certificate"
  }'
```

## 📖 First Usage

### 1. Login
- Navigate to http://localhost:3000
- Enter admin email and password
- System automatically redirects to admin dashboard

### 2. Dashboard Overview
- **Stats Widgets**: Show assigned, ongoing, pending, and completed tasks
- **Task Board**: Lists all tasks for your department
- **AI Assistant**: Right panel shows AI analysis when task is selected
- **Sidebar Filters**: Filter tasks by status

### 3. Create Test Tasks

```bash
# Using curl or API client
curl -X POST http://localhost:5000/api/tasks/create \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_JWT_TOKEN" \
  -d '{
    "studentId": "507f1f77bcf86cd799439011",
    "studentName": "John Doe",
    "studentEmail": "john@university.edu",
    "requestType": "Certificate Generation",
    "department": "Certificate",
    "description": "Requesting degree certificate",
    "documents": [],
    "priority": "High"
  }'
```

## 🏢 Production Deployment

### Backend Deployment (Using Render.com)

1. **Create Render Account**
   - Sign up at https://render.com

2. **Create New Web Service**
   - Select "Node"
   - Connect your GitHub repository
   - Set Root Directory: `./`

3. **Environment Variables**
   - Add all .env variables in Render dashboard

4. **Build Command**
   ```bash
   npm install
   ```

5. **Start Command**
   ```bash
   npm run server
   ```

### Frontend Deployment (Using Netlify)

1. **Build Frontend**
   ```bash
   cd client
   npm run build
   ```

2. **Deploy to Netlify**
   - Drag & drop `client/dist` folder to Netlify
   - Or connect GitHub for auto-deploy

3. **Environment Variables**
   - Set `REACT_APP_API_URL` to your backend URL

### Database Deployment (MongoDB Atlas)

1. **Create MongoDB Atlas Account**
   - Sign up at https://www.mongodb.com/cloud/atlas

2. **Create Cluster**
   - Select free tier
   - Configure security and access

3. **Get Connection String**
   - Update `MONGODB_URI` in production .env

4. **Create Indexes**
   ```javascript
   // For better performance
   db.tasks.createIndex({ department: 1, status: 1 })
   db.tasks.createIndex({ assignedAdmin: 1 })
   db.admins.createIndex({ email: 1 })
   ```

### Docker Deployment

1. **Create Dockerfile** (in root)
```dockerfile
FROM node:18-alpine

WORKDIR /app

COPY package*.json ./
RUN npm install

COPY . .

EXPOSE 5000

CMD ["npm", "run", "server"]
```

2. **Build & Run**
```bash
docker build -t admin-portal .
docker run -p 5000:5000 --env-file .env admin-portal
```

## 🧪 Testing & Validation

### API Testing with Postman

1. **Import Collection** (or create manually)
   - Create `Admin Login` request
   - Create `Get Tasks` request
   - Create `Update Task` request

2. **Sample Requests**

**Login:**
```
POST http://localhost:5000/api/auth/login
Content-Type: application/json

{
  "email": "cert.admin@university.edu",
  "password": "demo123"
}
```

**Get Dashboard Stats:**
```
GET http://localhost:5000/api/admin/dashboard/ADMIN_ID
Authorization: Bearer YOUR_TOKEN
```

### Frontend Testing

```bash
# Run in client directory
npm run dev

# Simulate different screen sizes
# Use browser DevTools device emulation
```

## 🔍 Monitoring & Debugging

### Backend Logs

```bash
# With debug info
DEBUG=* npm run server

# Watch mode
npm install -g nodemon
nodemon server/index.js
```

### Frontend DevTools

```bash
# React DevTools browser extension
# Redux DevTools (if using Redux)
# Network tab for API debugging
```

### Database Monitoring

```bash
# MongoDB Atlas Dashboard
# Check cluster metrics
# Monitor database operations
# View logs and alerts
```

## 📊 Performance Optimization

### Frontend
```javascript
// package.json - add these scripts
"analyze": "vite-plugin-visualizer",
"measure": "vite --profile"
```

### Backend
```javascript
// Add compression
import compression from 'compression';
app.use(compression());

// Add caching headers
app.use((req, res, next) => {
  res.set('Cache-Control', 'public, max-age=300');
  next();
});
```

## 🆘 Common Issues & Solutions

### Issue: "Cannot find module 'express'"
```bash
# Solution: Reinstall dependencies
rm -rf node_modules
npm install
```

### Issue: "MongoDB connection failed"
```bash
# Check MongoDB is running
mongosh

# If error, verify connection string in .env
MONGODB_URI=mongodb://localhost:27017/admin-portal
```

### Issue: "CORS error in frontend"
```javascript
// In server/index.js, update CORS
app.use(cors({
  origin: process.env.FRONTEND_URL || 'http://localhost:3000',
  credentials: true
}));
```

### Issue: "OpenAI API not responding"
- Verify API key is valid
- Check API key has GPT-3.5-turbo access
- Verify account has usage credits

### Issue: "Port already in use"
```bash
# Windows - find and kill process
Get-Process -Id (Get-NetTCPConnection -LocalPort 5000).OwningProcess | Stop-Process

# macOS/Linux
lsof -i :5000 | grep LISTEN | awk '{print $2}' | xargs kill -9
```

## 📱 Mobile Responsive Design

The application is fully responsive:

- **Mobile (< 480px)**: Single column layout
- **Tablet (480px - 1024px)**: Two-column layout
- **Desktop (> 1024px)**: Full three-column layout

Test on different devices:
```bash
# Chrome DevTools
- Toggle device toolbar (Ctrl+Shift+M)
- Select different device types
- Test touch interactions
```

## 🔐 Security Checklist

- [ ] Change JWT_SECRET to random 32+ character string
- [ ] Set NODE_ENV to "production" in production
- [ ] Enable HTTPS/SSL certificates
- [ ] Configure firewall rules
- [ ] Set up database backups
- [ ] Enable database authentication
- [ ] Use environment variables for all secrets
- [ ] Set up API rate limiting
- [ ] Enable CORS only for trusted domains
- [ ] Regular security audits and updates

## 📚 Useful Commands

```bash
# Development
npm run server          # Start backend
npm run client          # Start frontend
npm run dev             # Start both

# Production
npm run build           # Build frontend
npm start               # Start backend in production

# Database
npm run db:seed         # Seed initial data
npm run db:migrate      # Run migrations

# Monitoring
npm run analyze         # Analyze bundle size
npm run test            # Run tests
npm run lint            # Run linter
```

## 📞 Support & Troubleshooting

For issues:
1. Check error logs
2. Review this guide
3. Check MongoDB/API status
4. Clear browser cache
5. Restart development servers

---

**Last Updated**: May 2026
**Version**: 1.0.0
