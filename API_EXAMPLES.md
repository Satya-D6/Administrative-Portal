# API EXAMPLES & TESTING

## 🔐 Authentication Examples

### Register Admin
```bash
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "fullName": "Certificate Administrator",
    "email": "cert.admin@university.edu",
    "password": "demo123",
    "department": "Certificate"
  }'
```

Response:
```json
{
  "message": "Admin registered successfully",
  "admin": {
    "_id": "507f1f77bcf86cd799439011",
    "fullName": "Certificate Administrator",
    "email": "cert.admin@university.edu",
    "department": "Certificate"
  }
}
```

### Login
```bash
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "cert.admin@university.edu",
    "password": "demo123"
  }'
```

Response:
```json
{
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "admin": {
    "id": "507f1f77bcf86cd799439011",
    "fullName": "Certificate Administrator",
    "email": "cert.admin@university.edu",
    "department": "Certificate"
  }
}
```

### Verify Token
```bash
curl -X POST http://localhost:5000/api/auth/verify \
  -H "Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
```

Response:
```json
{
  "valid": true,
  "admin": {
    "id": "507f1f77bcf86cd799439011",
    "email": "cert.admin@university.edu",
    "department": "Certificate"
  }
}
```

## 📊 Admin Dashboard Examples

### Get Dashboard Stats
```bash
curl -X GET "http://localhost:5000/api/admin/dashboard/507f1f77bcf86cd799439011" \
  -H "Authorization: Bearer YOUR_JWT_TOKEN"
```

Response:
```json
{
  "admin": "Certificate Administrator",
  "department": "Certificate",
  "stats": {
    "assignedTasks": 5,
    "ongoingTasks": 3,
    "completedTasks": 12,
    "pendingApprovals": 2
  }
}
```

### Get All Tasks for Admin
```bash
curl -X GET "http://localhost:5000/api/admin/tasks/507f1f77bcf86cd799439011" \
  -H "Authorization: Bearer YOUR_JWT_TOKEN"
```

Response:
```json
[
  {
    "_id": "507f1f77bcf86cd799439012",
    "studentName": "John Doe",
    "studentEmail": "john@student.university.edu",
    "requestType": "Certificate Generation",
    "department": "Certificate",
    "priority": "High",
    "status": "Assigned",
    "description": "Requesting degree certificate for employment",
    "submissionDate": "2026-05-06T10:30:00Z",
    "aiAnalysis": {
      "complexity": 4,
      "riskLevel": "Low",
      "requiredDocuments": ["ID Card", "Transcript"],
      "missingInformation": []
    }
  }
]
```

### Get Tasks by Status
```bash
curl -X GET "http://localhost:5000/api/admin/tasks/507f1f77bcf86cd799439011/Assigned" \
  -H "Authorization: Bearer YOUR_JWT_TOKEN"
```

## 📋 Task Management Examples

### Create Task
```bash
curl -X POST http://localhost:5000/api/tasks/create \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_JWT_TOKEN" \
  -d '{
    "studentId": "507f1f77bcf86cd799439013",
    "studentName": "Jane Smith",
    "studentEmail": "jane@student.university.edu",
    "requestType": "Certificate Generation",
    "department": "Certificate",
    "description": "Need degree certificate for visa application",
    "documents": [
      {
        "name": "ID_Proof.pdf",
        "url": "https://storage.example.com/files/id.pdf"
      }
    ]
  }'
```

Response:
```json
{
  "message": "Task created successfully",
  "task": {
    "_id": "507f1f77bcf86cd799439014",
    "studentName": "Jane Smith",
    "status": "Assigned",
    "priority": "High",
    "submissionDate": "2026-05-06T10:35:00Z",
    "deadline": "2026-05-13T10:35:00Z"
  }
}
```

### Get Task Details
```bash
curl -X GET "http://localhost:5000/api/tasks/507f1f77bcf86cd799439014" \
  -H "Authorization: Bearer YOUR_JWT_TOKEN"
```

Response:
```json
{
  "_id": "507f1f77bcf86cd799439014",
  "studentName": "Jane Smith",
  "studentEmail": "jane@student.university.edu",
  "requestType": "Certificate Generation",
  "priority": "High",
  "status": "Assigned",
  "description": "Need degree certificate for visa application",
  "documents": [
    {
      "name": "ID_Proof.pdf",
      "url": "https://storage.example.com/files/id.pdf",
      "uploadedAt": "2026-05-06T10:35:00Z"
    }
  ],
  "aiAnalysis": {
    "complexity": 4,
    "riskLevel": "Low",
    "requiredDocuments": ["ID Card", "Proof of Graduation"],
    "missingInformation": []
  },
  "auditTrail": []
}
```

### Update Task Status
```bash
curl -X PUT "http://localhost:5000/api/admin/tasks/507f1f77bcf86cd799439014/status" \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_JWT_TOKEN" \
  -d '{
    "status": "Ongoing",
    "adminId": "507f1f77bcf86cd799439011"
  }'
```

Response:
```json
{
  "message": "Task updated",
  "task": {
    "_id": "507f1f77bcf86cd799439014",
    "status": "Ongoing",
    "auditTrail": [
      {
        "action": "Status changed to Ongoing",
        "performedBy": "507f1f77bcf86cd799439011",
        "timestamp": "2026-05-06T10:40:00Z"
      }
    ]
  }
}
```

### Request More Information
```bash
curl -X POST "http://localhost:5000/api/admin/tasks/507f1f77bcf86cd799439014/request-info" \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_JWT_TOKEN" \
  -d '{
    "requiredInfo": [
      "Proof of degree completion",
      "Current employment letter"
    ],
    "adminId": "507f1f77bcf86cd799439011"
  }'
```

## 🤖 AI Features Examples

### Analyze Task
```bash
curl -X POST "http://localhost:5000/api/ai/analyze/507f1f77bcf86cd799439014" \
  -H "Authorization: Bearer YOUR_JWT_TOKEN"
```

Response:
```json
{
  "message": "AI analysis completed",
  "analysis": {
    "requiredDocuments": ["ID Card", "Transcript", "Degree Certificate"],
    "missingInformation": [],
    "complexity": 4,
    "riskLevel": "Low",
    "recommendations": [
      "Verify degree completion date",
      "Check student ID validity",
      "Validate GPA requirements"
    ],
    "approvalSteps": [
      "Document Verification",
      "Eligibility Check",
      "Final Authorization"
    ]
  }
}
```

### Generate Smart Reply
```bash
curl -X POST "http://localhost:5000/api/ai/generate-reply/507f1f77bcf86cd799439014" \
  -H "Authorization: Bearer YOUR_JWT_TOKEN"
```

Response:
```json
{
  "message": "Smart reply generated",
  "reply": "Dear Jane,\n\nThank you for submitting your request for a degree certificate. We have received all the necessary documents and your application is currently under review.\n\nThe following information has been verified:\n- Student ID: Valid\n- Academic Records: Complete\n- Graduation Status: Confirmed\n\nYour certificate will be generated and delivered within 2-3 business days. You will receive an email notification once it's ready.\n\nBest regards,\nAdministration"
}
```

### Predict Complexity
```bash
curl -X POST "http://localhost:5000/api/ai/predict-complexity/507f1f77bcf86cd799439014" \
  -H "Authorization: Bearer YOUR_JWT_TOKEN"
```

## 📄 Certificate Examples

### Generate Certificate
```bash
curl -X POST "http://localhost:5000/api/certificates/generate/507f1f77bcf86cd799439014" \
  -H "Authorization: Bearer YOUR_JWT_TOKEN"
```

Response:
```json
{
  "message": "Certificate generated",
  "certificate": {
    "_id": "507f1f77bcf86cd799439015",
    "taskId": "507f1f77bcf86cd799439014",
    "studentName": "Jane Smith",
    "certificateType": "Certificate Generation",
    "verificationId": "CERT-A1B2C3D4",
    "status": "Generated",
    "generatedAt": "2026-05-06T10:45:00Z"
  },
  "verificationId": "CERT-A1B2C3D4"
}
```

### Get Certificate
```bash
curl -X GET "http://localhost:5000/api/certificates/507f1f77bcf86cd799439015" \
  -H "Authorization: Bearer YOUR_JWT_TOKEN"
```

### Approve Certificate
```bash
curl -X PUT "http://localhost:5000/api/certificates/507f1f77bcf86cd799439015/approve" \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_JWT_TOKEN" \
  -d '{
    "adminId": "507f1f77bcf86cd799439011",
    "comments": "All documents verified. Ready for delivery."
  }'
```

Response:
```json
{
  "message": "Certificate approved",
  "certificate": {
    "_id": "507f1f77bcf86cd799439015",
    "status": "Approved",
    "issuedBy": "507f1f77bcf86cd799439011",
    "issuedAt": "2026-05-06T10:50:00Z"
  }
}
```

### Reject Certificate
```bash
curl -X PUT "http://localhost:5000/api/certificates/507f1f77bcf86cd799439015/reject" \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_JWT_TOKEN" \
  -d '{
    "adminId": "507f1f77bcf86cd799439011",
    "reason": "Missing proof of graduation"
  }'
```

### Mark as Delivered
```bash
curl -X PUT "http://localhost:5000/api/certificates/507f1f77bcf86cd799439015/deliver" \
  -H "Authorization: Bearer YOUR_JWT_TOKEN"
```

## 🧪 Testing with Postman

### 1. Set Environment Variables
```json
{
  "base_url": "http://localhost:5000",
  "api_token": "",
  "admin_id": "",
  "task_id": ""
}
```

### 2. Create Request Collection
- Login (Get token)
- Get Dashboard Stats
- Get Tasks
- Update Task Status
- Analyze Task
- Generate Certificate
- Approve Certificate

### 3. Pre-request Script
```javascript
// For token reuse
if (!pm.environment.get("api_token")) {
  // Automatically login if no token
  pm.sendRequest({
    url: pm.environment.get("base_url") + "/api/auth/login",
    method: "POST",
    header: {
      "Content-Type": "application/json"
    },
    body: {
      mode: "raw",
      raw: JSON.stringify({
        email: "cert.admin@university.edu",
        password: "demo123"
      })
    }
  }, (err, response) => {
    if (!err) {
      pm.environment.set("api_token", response.json().token);
    }
  });
}
```

## 📊 Sample Data for Testing

### Admin
```json
{
  "fullName": "Test Admin",
  "email": "test@university.edu",
  "password": "test123",
  "department": "Certificate"
}
```

### Student
```json
{
  "name": "Test Student",
  "email": "student@university.edu",
  "phoneNumber": "9876543210",
  "studentId": "UNIV123456",
  "department": "Computer Science",
  "semester": 8
}
```

### Task
```json
{
  "studentName": "Test Student",
  "studentEmail": "student@university.edu",
  "requestType": "Certificate Generation",
  "department": "Certificate",
  "description": "Test request for certificate",
  "priority": "High"
}
```

---

**API Examples Version**: 1.0.0
**Last Updated**: May 2026
