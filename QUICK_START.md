# QUICK REFERENCE GUIDE

## 🚀 Start Development (30 seconds)

```bash
# Terminal 1
npm run server

# Terminal 2  
npm run client

# Open browser
http://localhost:3000
```

## 🔑 Login Credentials

```
Email: cert.admin@university.edu
Password: demo123
```

## 📁 Key Files

| File | Purpose |
|------|---------|
| `server/index.js` | Main server entry point |
| `server/models/` | Database schemas |
| `server/routes/` | API endpoints |
| `client/src/App.jsx` | Main React component |
| `client/src/pages/` | Page components |
| `client/src/components/` | Reusable components |
| `.env` | Environment variables |
| `package.json` | Dependencies |

## 🌐 API Endpoints

### Authentication
```
POST   /api/auth/login
POST   /api/auth/register
POST   /api/auth/verify
```

### Tasks
```
GET    /api/tasks/:taskId
POST   /api/tasks/create
PUT    /api/tasks/:taskId
```

### Admin
```
GET    /api/admin/dashboard/:adminId
GET    /api/admin/tasks/:adminId
GET    /api/admin/tasks/:adminId/:status
PUT    /api/admin/tasks/:taskId/status
POST   /api/admin/tasks/:taskId/request-info
```

### AI
```
POST   /api/ai/analyze/:taskId
POST   /api/ai/generate-reply/:taskId
POST   /api/ai/predict-complexity/:taskId
```

### Certificates
```
POST   /api/certificates/generate/:taskId
GET    /api/certificates/:certificateId
PUT    /api/certificates/:certificateId/approve
PUT    /api/certificates/:certificateId/reject
PUT    /api/certificates/:certificateId/deliver
```

## 🎨 Main UI Pages

| Page | Route | Purpose |
|------|-------|---------|
| Login | `/login` | Admin authentication |
| Dashboard | `/dashboard` | Main workspace |
| Task Detail | `/task/:taskId` | Task management |
| Analytics | `/analytics` | Performance metrics |

## 📊 Database Collections

| Collection | Purpose |
|-----------|---------|
| `admins` | Admin user accounts |
| `students` | Student information |
| `tasks` | Request tasks |
| `certificates` | Generated certificates |

## 💻 Common Commands

```bash
# Install dependencies
npm install
npm run install-all

# Run development
npm run server
npm run client
npm run dev

# Build for production
npm run build

# Clean start
rm -rf node_modules
npm install

# Check backend health
curl http://localhost:5000/api/health
```

## 🔧 Environment Variables

```env
MONGODB_URI           # Database connection
PORT                  # Server port (5000)
JWT_SECRET           # Authentication key
OPENAI_API_KEY       # AI API key
SERVICENOW_URL       # ServiceNow instance
SERVICENOW_USERNAME  # ServiceNow username
SERVICENOW_PASSWORD  # ServiceNow password
```

## 🐛 Debugging Tips

### Frontend Issues
1. Open DevTools (F12)
2. Check Console for errors
3. Check Network tab for API calls
4. Verify localStorage (Application tab)

### Backend Issues
1. Check terminal for error logs
2. Verify MongoDB connection
3. Test API with Postman
4. Check environment variables

### Database Issues
```bash
# Connect to MongoDB
mongosh

# View databases
show dbs

# Switch to database
use admin-portal

# View collections
show collections

# View documents
db.admins.find()
```

## 📱 Responsive Breakpoints

```css
Mobile:   < 480px
Tablet:   480px - 1024px
Desktop:  > 1024px
```

## 🎯 Feature Checklist

### Must Have (MVP)
- [x] Admin login
- [x] Task dashboard
- [x] Task detail view
- [x] Task status update
- [x] AI analysis

### Should Have
- [ ] Email notifications
- [ ] Advanced search
- [ ] Export reports
- [ ] Department filtering
- [ ] Analytics

### Nice to Have
- [ ] Real-time updates
- [ ] Mobile app
- [ ] Dark mode
- [ ] Multi-language
- [ ] Custom themes

## 🚨 Troubleshooting Quick Fixes

### Port Already in Use
```bash
# Windows
netstat -ano | findstr :5000
taskkill /PID <PID> /F

# macOS/Linux
lsof -i :5000
kill -9 <PID>
```

### MongoDB Connection Failed
```bash
# Start MongoDB
mongod

# Test connection
mongosh
```

### CORS Error
- Check frontend URL in CORS config
- Verify API URL in frontend
- Clear browser cache

### OpenAI Error
- Verify API key is valid
- Check API account has credits
- Verify model permissions

## 📞 Support Resources

- [React Docs](https://react.dev)
- [Node.js Docs](https://nodejs.org/docs)
- [MongoDB Docs](https://docs.mongodb.com)
- [Express Docs](https://expressjs.com)
- [OpenAI Docs](https://platform.openai.com/docs)

## 📈 Performance Tips

### Frontend
- Use React DevTools Profiler
- Check bundle size: `npm run analyze`
- Lazy load components
- Optimize images

### Backend
- Monitor API response times
- Use database indexes
- Enable caching
- Implement pagination

### Database
- Create indexes on queries
- Archive old records
- Regular backups
- Monitor connections

## 🔐 Security Reminders

- ✅ Never commit .env file
- ✅ Use strong JWT secret
- ✅ Validate all inputs
- ✅ Hash passwords with bcrypt
- ✅ Enable HTTPS in production
- ✅ Regular security updates

## 📝 File Naming Conventions

| Type | Convention | Example |
|------|-----------|---------|
| Components | PascalCase | `TaskBoard.jsx` |
| Hooks | camelCase + "use" | `useAuth.js` |
| Utils | camelCase | `helpers.js` |
| Styles | match component | `TaskBoard.css` |
| Models | PascalCase | `Task.js` |
| Routes | kebab-case | `/api/admin` |

## 🎓 Best Practices

1. **Components**: Keep small and focused
2. **Functions**: Single responsibility principle
3. **Naming**: Clear, descriptive names
4. **Comments**: Explain "why", not "what"
5. **Error Handling**: Catch and log errors
6. **Testing**: Test critical paths
7. **Documentation**: Keep it updated
8. **Performance**: Monitor and optimize

---

**Quick Reference Version**: 1.0.0
**Last Updated**: May 2026
