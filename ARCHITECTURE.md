# SYSTEM ARCHITECTURE & DESIGN

## 🏗️ High-Level Architecture

```
┌─────────────────────────────────────────────────────────────┐
│                     CLIENT LAYER (React)                     │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐       │
│  │   Login      │  │  Dashboard   │  │  Analytics   │       │
│  │   Page       │  │   Page       │  │   Page       │       │
│  └──────────────┘  └──────────────┘  └──────────────┘       │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐       │
│  │ Task Detail  │  │ AI Assistant │  │  Components  │       │
│  │   Page       │  │   Panel      │  │   Library    │       │
│  └──────────────┘  └──────────────┘  └──────────────┘       │
└─────────────────────────────────────────────────────────────┘
                            ↓ (HTTP/REST)
┌─────────────────────────────────────────────────────────────┐
│                    API GATEWAY LAYER                         │
│            Express.js with CORS & Authentication            │
└─────────────────────────────────────────────────────────────┘
                            ↓
┌─────────────────────────────────────────────────────────────┐
│                  API ROUTES LAYER (Node.js)                  │
│  ┌──────────┐  ┌──────────┐  ┌──────────┐  ┌──────────┐    │
│  │  Auth    │  │  Admin   │  │  Tasks   │  │   AI     │    │
│  │ Routes   │  │ Routes   │  │ Routes   │  │ Routes   │    │
│  └──────────┘  └──────────┘  └──────────┘  └──────────┘    │
│  ┌──────────┐  ┌──────────┐                                 │
│  │Certificate│  │ServiceNow│                                │
│  │ Routes   │  │ Routes   │                                 │
│  └──────────┘  └──────────┘                                 │
└─────────────────────────────────────────────────────────────┘
         ↓              ↓              ↓              ↓
   ┌──────────┐   ┌──────────┐   ┌──────────┐   ┌──────────┐
   │ MongoDB  │   │ OpenAI   │   │ServiceNow│   │FileStore │
   │Database  │   │  API     │   │  API     │   │(GridFS)  │
   └──────────┘   └──────────┘   └──────────┘   └──────────┘
```

## 📊 Data Flow Diagram

```
┌─────────────┐
│   Student   │
└──────┬──────┘
       │ Submits Request
       ↓
┌─────────────────────────┐
│  Student Portal/Form    │
│  (WhatsApp/Web Chat)    │
└──────┬──────────────────┘
       │ Upload Documents
       ↓
┌─────────────────────────┐
│  Create Task Record     │
│  Set Priority           │
└──────┬──────────────────┘
       │
       ↓ Route to Department
┌─────────────────────────┐
│   ServiceNow Ticket     │
│   (Create Ticket)       │
└──────┬──────────────────┘
       │
       ↓ Assign to Admin
┌─────────────────────────┐
│   Admin Dashboard       │
│   (Show in Assigned)    │
└──────┬──────────────────┘
       │ AI Analysis
       ↓
┌─────────────────────────┐
│   AI Assistant Panel    │
│   (Recommendations)     │
└──────┬──────────────────┘
       │ Admin Reviews
       ↓
┌──────────────────────────────┐
│   If More Info Needed:       │
│   → Request from Student     │
│   → Task stays in Ongoing    │
│   ↓ (else)                   │
│   Start Approval Workflow    │
└──────┬───────────────────────┘
       │
       ├─→ Document Verification
       ├─→ Eligibility Validation
       ├─→ Department Approval
       └─→ Final Authorization
       │
       ↓ All Steps Approved?
       │
   ┌───┴────┬──────────────┐
   │ NO     │ YES          │
   │        │              │
   ↓        ↓              ↓
REJECTED  APPROVED   COMPLETE
   │        │         │
   │        ├─→ Generate Certificate
   │        │   - Fill Template
   │        │   - Digital Seal
   │        │   - Verification ID
   │        │   - Generate PDF
   │        │
   │        ├─→ Manual Review (if confidential)
   │        │   - Assign Meeting
   │        │   - Send Confirmation
   │        │
   │        ├─→ Final Approval
   │        │   - Update Status
   │        │   - Deliver Certificate
   │        │   - Send Notification
   │        │
   │        └─→ Archive Records
   │
   └─→ Notify Student
       Send Correction Instructions
```

## 🗄️ Database Schema

### Admin Collection
```javascript
{
  _id: ObjectId,
  fullName: String,
  email: String (unique),
  password: String (hashed),
  department: String (enum),
  role: String,
  isActive: Boolean,
  lastLogin: Date,
  createdAt: Date
}
```

### Task Collection
```javascript
{
  _id: ObjectId,
  studentId: ObjectId (ref: Student),
  studentName: String,
  studentEmail: String,
  requestType: String (enum),
  department: String (enum),
  priority: String (enum),
  status: String (enum),
  description: String,
  documents: [
    {
      name: String,
      url: String,
      uploadedAt: Date
    }
  ],
  aiAnalysis: {
    requiredDocuments: [String],
    missingInformation: [String],
    complexity: Number (1-10),
    riskLevel: String,
    recommendations: [String]
  },
  approvalWorkflow: [
    {
      step: String,
      status: String,
      approvedBy: ObjectId (ref: Admin),
      approvedAt: Date,
      comments: String
    }
  ],
  assignedAdmin: ObjectId (ref: Admin),
  submissionDate: Date,
  deadline: Date,
  completedAt: Date,
  serviceNowTicketId: String,
  auditTrail: [
    {
      action: String,
      performedBy: String,
      timestamp: Date,
      details: String
    }
  ]
}
```

### Certificate Collection
```javascript
{
  _id: ObjectId,
  taskId: ObjectId (ref: Task),
  studentId: ObjectId (ref: Student),
  studentName: String,
  certificateType: String,
  generatedAt: Date,
  issuedAt: Date,
  expiresAt: Date,
  verificationId: String (unique),
  pdfUrl: String,
  status: String (enum),
  digitalSignature: String,
  issuedBy: ObjectId (ref: Admin),
  isConfidential: Boolean,
  auditLog: [
    {
      action: String,
      timestamp: Date
    }
  ]
}
```

### Student Collection
```javascript
{
  _id: ObjectId,
  name: String,
  email: String (unique),
  phoneNumber: String,
  studentId: String (unique),
  department: String,
  semester: Number,
  documents: [
    {
      type: String,
      name: String,
      url: String,
      uploadedAt: Date
    }
  ],
  serviceNowId: String,
  createdAt: Date
}
```

## 🔐 Authentication Flow

```
User Input (Email/Password)
        ↓
   Validation
        ↓
   DB Lookup (Admin)
        ↓
   Password Comparison (bcrypt)
        ↓
   JWT Token Generation
        ↓
   Return Token + Admin Data
        ↓
   Store in localStorage
        ↓
   Include in API Requests
        ↓
   Server Validates Token
        ↓
   Execute Route Handler
```

## 🤖 AI Integration Pipeline

```
Task Submission
        ↓
Extract Text & Metadata
        ↓
Send to OpenAI API
        ↓
Receive Analysis Response
        ↓
Parse JSON Response
        ↓
Store aiAnalysis in DB
        ↓
Display in UI
        ↓
Admin Makes Decision
        ↓
Log Action & Update Status
```

## 📱 Component Hierarchy

```
App
├── Router
│   ├── Login
│   ├── Dashboard
│   │   ├── Navbar
│   │   ├── Sidebar
│   │   ├── TaskBoard
│   │   │   └── TaskCard (multiple)
│   │   ├── AIAssistant
│   │   └── StatsWidget (multiple)
│   ├── TaskDetail
│   │   ├── Navbar
│   │   ├── TaskSection
│   │   ├── DocumentList
│   │   └── Timeline
│   ├── Analytics
│   │   ├── Navbar
│   │   ├── StatsCard (multiple)
│   │   └── Chart
│   └── ProtectedRoute
├── Protected Routes
│   └── useAuth Hook
└── Global Styles
```

## 🔄 API Request/Response Pattern

### Request Format
```javascript
{
  method: 'GET|POST|PUT|DELETE',
  url: 'http://localhost:5000/api/...',
  headers: {
    'Authorization': 'Bearer JWT_TOKEN',
    'Content-Type': 'application/json'
  },
  data: {
    // Request payload
  }
}
```

### Response Format
```javascript
{
  status: Number,
  data: {
    // Response payload
  },
  message: String,
  error: String (if error)
}
```

## 🎨 UI State Management

```
Global State
├── Authentication
│   ├── authToken
│   ├── user
│   └── isAuthenticated
├── Dashboard
│   ├── tasks
│   ├── selectedTask
│   ├── filter
│   └── loading
├── Admin
│   ├── adminData
│   ├── department
│   └── permissions
└── UI
    ├── sidebarOpen
    ├── theme
    └── notifications
```

## 📈 Scalability Considerations

### Database Optimization
- Indexing on frequently queried fields
- Aggregation pipelines for analytics
- Sharding for large datasets
- Connection pooling

### API Optimization
- Request caching (Redis)
- Response pagination
- Rate limiting
- Load balancing

### Frontend Optimization
- Code splitting by route
- Lazy loading components
- Asset minification
- Service Worker for offline support

## 🔧 Deployment Architecture

### Development
```
Local Machine
├── Node.js Server (port 5000)
├── React Dev Server (port 3000)
└── MongoDB Local (port 27017)
```

### Production
```
Load Balancer
├── API Server (Node.js on Docker)
├── API Server (Node.js on Docker)
└── API Server (Node.js on Docker)

Database Layer
├── MongoDB Atlas (Primary)
├── MongoDB Atlas (Replica)
└── MongoDB Atlas (Replica)

CDN/Static Files
└── Netlify/Vercel for React Build

External Services
├── OpenAI API
├── ServiceNow API
└── Email Service (SendGrid/Mailgun)
```

## 📊 Performance Metrics

### Target KPIs
- Page Load Time: < 2s
- API Response Time: < 500ms
- Task Load Time: < 1s
- 99.9% Uptime
- < 100ms interaction response

### Monitoring
- APM (Application Performance Monitoring)
- Error tracking (Sentry)
- User analytics
- Database query analysis

---

**Document Version**: 1.0.0
**Last Updated**: May 2026
