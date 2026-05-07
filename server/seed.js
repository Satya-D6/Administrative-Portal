import mongoose from 'mongoose';
import bcrypt from 'bcryptjs';
import dotenv from 'dotenv';
import Admin from './models/Admin.js';
import Student from './models/Student.js';
import Task from './models/Task.js';

dotenv.config();

const seedAdmins = async () => {
  try {
    // Connect to MongoDB
    await mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/admin-portal');
    console.log('✅ Connected to MongoDB');

    // Clear existing admins (optional)
    await Admin.deleteMany({});
    console.log('🗑️ Cleared existing admins');

    // Create test admins with hashed passwords
    const admins = [
      {
        fullName: 'Certificate Admin',
        email: 'cert@admin.com',
        password: 'Admin@123',
        department: 'Certificate',
        role: 'admin',
        isActive: true,
      },
      {
        fullName: 'Exam Cell Admin',
        email: 'exam@admin.com',
        password: 'Admin@123',
        department: 'Exam Cell',
        role: 'admin',
        isActive: true,
      },
      {
        fullName: 'Scholarship Admin',
        email: 'scholarship@admin.com',
        password: 'Admin@123',
        department: 'Scholarship',
        role: 'admin',
        isActive: true,
      },
      {
        fullName: 'Hostel Admin',
        email: 'hostel@admin.com',
        password: 'Admin@123',
        department: 'Hostel',
        role: 'admin',
        isActive: true,
      },
      {
        fullName: 'IT Support Admin',
        email: 'itsupport@admin.com',
        password: 'Admin@123',
        department: 'IT Support',
        role: 'admin',
        isActive: true,
      },
    ];

    // Hash passwords and insert
    const hashedAdmins = await Promise.all(
      admins.map(async (admin) => ({
        ...admin,
        password: await bcrypt.hash(admin.password, 10),
      }))
    );

    const createdAdmins = await Admin.insertMany(hashedAdmins);
    console.log('✅ Created ' + createdAdmins.length + ' admin accounts');

    // Display credentials
    console.log('\n🔐 TEST CREDENTIALS:');
    console.log('═══════════════════════════════════════');
    createdAdmins.forEach((admin, index) => {
      console.log(`\n${index + 1}. ${admin.fullName}`);
      console.log(`   📧 Email: ${admin.email}`);
      console.log(`   🔑 Password: Admin@123`);
      console.log(`   🏢 Department: ${admin.department}`);
    });
    console.log('\n═══════════════════════════════════════');

    // Create sample students
    await Student.deleteMany({});
    const students = await Student.insertMany([
      {
        studentId: 'STU001',
        name: 'Raj Kumar',
        email: 'raj.kumar@student.com',
        phoneNumber: '9876543210',
        documents: [],
      },
      {
        studentId: 'STU002',
        name: 'Priya Singh',
        email: 'priya.singh@student.com',
        phoneNumber: '9876543211',
        documents: [],
      },
      {
        studentId: 'STU003',
        name: 'Amit Patel',
        email: 'amit.patel@student.com',
        phoneNumber: '9876543212',
        documents: [],
      },
      {
        studentId: 'STU004',
        name: 'Neha Verma',
        email: 'neha.verma@student.com',
        phoneNumber: '9876543213',
        documents: [],
      },
    ]);
    console.log('✅ Created ' + students.length + ' student accounts');

    // Create sample tasks for Hostel department
    await Task.deleteMany({});
    const hostelAdminId = createdAdmins.find((a) => a.department === 'Hostel')?._id;

    const tasks = await Task.insertMany([
      {
        studentId: students[0]._id,
        studentName: 'Raj Kumar',
        studentEmail: 'raj.kumar@student.com',
        requestType: 'Hostel Allocation',
        department: 'Hostel',
        description: 'Requesting a room change from Block A to Block C due to noise issues in current room',
        priority: 'High',
        status: 'Assigned',
        assignedAdmin: hostelAdminId,
        deadline: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000),
        documents: [
          {
            filename: 'complaint_letter.pdf',
            uploadDate: new Date(),
            fileSize: '245KB',
          },
        ],
        aiAnalysis: {
          complexity: 6,
          riskLevel: 'Medium',
          requiredDocuments: ['Room complaint form', 'Medical certificate (if health issue)'],
          missingInformation: [],
          recommendations: [
            'Verify block availability before approval',
            'Check room assignment history',
            'Confirm no pending dues',
          ],
          approvalSteps: ['Room Verification', 'Block Availability Check', 'Final Approval'],
        },
      },
      {
        studentId: students[1]._id,
        studentName: 'Priya Singh',
        studentEmail: 'priya.singh@student.com',
        requestType: 'Financial Aid',
        department: 'Hostel',
        description:
          'Requesting hostel fee waiver for the current academic year due to financial hardship',
        priority: 'High',
        status: 'Ongoing',
        assignedAdmin: hostelAdminId,
        deadline: new Date(Date.now() + 5 * 24 * 60 * 60 * 1000),
        documents: [
          {
            filename: 'financial_statement.pdf',
            uploadDate: new Date(),
            fileSize: '512KB',
          },
          {
            filename: 'parent_income_proof.pdf',
            uploadDate: new Date(),
            fileSize: '380KB',
          },
        ],
        aiAnalysis: {
          complexity: 8,
          riskLevel: 'High',
          requiredDocuments: [
            'Income proof from parents',
            'Bank statements',
            'Hostel fee waiver form',
          ],
          missingInformation: ['Parent aadhar copy'],
          recommendations: [
            'Request parent Aadhar copy',
            'Verify financial documents',
            'Check scholarship eligibility',
            'Escalate to finance department',
          ],
          approvalSteps: [
            'Document Verification',
            'Financial Assessment',
            'Committee Review',
            'Final Approval',
          ],
        },
      },
      {
        studentId: students[2]._id,
        studentName: 'Amit Patel',
        studentEmail: 'amit.patel@student.com',
        requestType: 'Hostel Allocation',
        department: 'Hostel',
        description: 'Requesting guest room for parents visit on 15-16 May 2026',
        priority: 'Medium',
        status: 'Assigned',
        assignedAdmin: hostelAdminId,
        deadline: new Date(Date.now() + 4 * 24 * 60 * 60 * 1000),
        documents: [
          {
            filename: 'guest_details.pdf',
            uploadDate: new Date(),
            fileSize: '156KB',
          },
        ],
        aiAnalysis: {
          complexity: 3,
          riskLevel: 'Low',
          requiredDocuments: ['Guest details form', 'ID proof (guest)', 'Booking request form'],
          missingInformation: [],
          recommendations: [
            'Verify guest details',
            'Check room availability for dates',
            'Confirm booking deposit',
          ],
          approvalSteps: ['Details Verification', 'Room Availability Check', 'Approval'],
        },
      },
      {
        studentId: students[3]._id,
        studentName: 'Neha Verma',
        studentEmail: 'neha.verma@student.com',
        requestType: 'IT Support',
        department: 'Hostel',
        description: 'Filing a formal complaint regarding repetitive and poor quality meals in hostel mess',
        priority: 'Medium',
        status: 'Pending Review',
        assignedAdmin: hostelAdminId,
        deadline: new Date(Date.now() + 3 * 24 * 60 * 60 * 1000),
        documents: [
          {
            filename: 'complaint_form.pdf',
            uploadDate: new Date(),
            fileSize: '98KB',
          },
        ],
        aiAnalysis: {
          complexity: 4,
          riskLevel: 'Low',
          requiredDocuments: ['Formal complaint form', 'Mess attendance records'],
          missingInformation: ['Specific dates of poor meals'],
          recommendations: [
            'Request detailed dates and meals',
            'Escalate to mess committee',
            'Schedule meeting with mess contractor',
            'Consider student feedback survey',
          ],
          approvalSteps: ['Complaint Registration', 'Mess Committee Review', 'Action Plan'],
        },
      },
    ]);
    console.log('✅ Created ' + tasks.length + ' hostel tasks');

    console.log('\n📋 SAMPLE TASKS CREATED:');
    console.log('═══════════════════════════════════════');
    tasks.forEach((task, index) => {
      console.log(`\n${index + 1}. ${task.requestType}`);
      console.log(`   👤 Student: ${task.studentName}`);
      console.log(`   📧 Email: ${task.studentEmail}`);
      console.log(`   🎯 Priority: ${task.priority}`);
      console.log(`   ⏱️ Status: ${task.status}`);
      console.log(`   🔢 Complexity: ${task.aiAnalysis.complexity}/10`);
      console.log(`   ⚠️ Risk Level: ${task.aiAnalysis.riskLevel}`);
    });
    console.log('\n═══════════════════════════════════════');

    await mongoose.connection.close();
    console.log('\n✅ Seed completed successfully!');
    process.exit(0);
  } catch (error) {
    console.error('❌ Seed failed:', error);
    process.exit(1);
  }
};

seedAdmins();
