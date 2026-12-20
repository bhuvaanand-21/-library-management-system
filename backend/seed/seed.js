const mongoose = require('mongoose');
const Admin = require('../models/Admin');
const Student = require('../models/Student');
const Category = require('../models/Category');
const Author = require('../models/Author');
const Book = require('../models/Book');
const IssuedBook = require('../models/IssuedBook');
const Counter = require('../models/Counter');

/**
 * Populate MongoDB with the reference library data (clears existing docs first).
 */
async function seedCollections() {
  await Promise.all([
    Admin.deleteMany({}),
    Student.deleteMany({}),
    Category.deleteMany({}),
    Author.deleteMany({}),
    Book.deleteMany({}),
    IssuedBook.deleteMany({}),
    Counter.deleteMany({})
  ]);

  await Admin.create({
    fullName: 'Anuj Kumar',
    adminEmail: 'admin@gmail.com',
    userName: 'admin',
    password: 'Test@123'
  });

  const categoryData = [
    { key: 4, categoryName: 'Romantic', status: 1 },
    { key: 5, categoryName: 'Technology', status: 1 },
    { key: 6, categoryName: 'Science', status: 1 },
    { key: 7, categoryName: 'Management', status: 1 },
    { key: 8, categoryName: 'General', status: 1 },
    { key: 9, categoryName: 'Programming', status: 1 }
  ];
  const catMap = {};
  for (const item of categoryData) {
    const doc = await Category.create({ categoryName: item.categoryName, status: item.status });
    catMap[item.key] = doc._id;
  }

  const authorData = [
    { key: 1, authorName: 'Anuj kumar' },
    { key: 2, authorName: 'Chetan Bhagat' },
    { key: 3, authorName: 'Anita Desai' },
    { key: 4, authorName: 'HC Verma' },
    { key: 5, authorName: 'R.D. Sharma' },
    { key: 10, authorName: 'Dr. Andy Williams' },
    { key: 11, authorName: 'Kyle Hill' },
    { key: 12, authorName: 'Robert T. Kiyosaki' },
    { key: 13, authorName: 'Kelly Barnhill' },
    { key: 14, authorName: 'Herbert Schildt' },
    { key: 16, authorName: 'Tiffany Timbers' },
    { key: 18, authorName: 'John Shovic' }
  ];
  const authorMap = {};
  for (const item of authorData) {
    const doc = await Author.create({ authorName: item.authorName });
    authorMap[item.key] = doc._id;
  }

  const booksData = [
    {
      key: 1,
      bookName: 'PHP And MySql programming',
      catKey: 5,
      authorKey: 1,
      isbnNumber: '222333',
      bookPrice: 20.0,
      bookImage: '1efecc0ca822e40b7b673c0d79ae943f.jpg',
      isIssued: 1,
      bookQty: 10
    },
    {
      key: 3,
      bookName: 'Physics',
      catKey: 6,
      authorKey: 4,
      isbnNumber: '1111',
      bookPrice: 15.0,
      bookImage: 'dd8267b57e0e4feee5911cb1e1a03a79.jpg',
      isIssued: 0,
      bookQty: 10
    },
    {
      key: 5,
      bookName: "Murach's MySQL",
      catKey: 5,
      authorKey: 1,
      isbnNumber: '9350237695',
      bookPrice: 455.0,
      bookImage: '5939d64655b4d2ae443830d73abc35b6.jpg',
      isIssued: 0,
      bookQty: 20
    },
    {
      key: 6,
      bookName: 'WordPress for Beginners 2022: A Visual Step-by-Step Guide to Mastering WordPress',
      catKey: 5,
      authorKey: 10,
      isbnNumber: 'B019MO3WCM',
      bookPrice: 100.0,
      bookImage: '144ab706ba1cb9f6c23fd6ae9c0502b3.jpg',
      isIssued: 0,
      bookQty: 15
    },
    {
      key: 7,
      bookName: 'WordPress Mastery Guide',
      catKey: 5,
      authorKey: 11,
      isbnNumber: 'B09NKWH7NP',
      bookPrice: 53.0,
      bookImage: '90083a56014186e88ffca10286172e64.jpg',
      isIssued: 1,
      bookQty: 14
    },
    {
      key: 8,
      bookName: 'Rich Dad Poor Dad: What the Rich Teach Their Kids About Money That the Poor and Middle Class Do Not',
      catKey: 8,
      authorKey: 12,
      isbnNumber: 'B07C7M8SX9',
      bookPrice: 120.0,
      bookImage: '52411b2bd2a6b2e0df3eb10943a5b640.jpg',
      isIssued: 0,
      bookQty: 5
    },
    {
      key: 9,
      bookName: 'The Girl Who Drank the Moon',
      catKey: 8,
      authorKey: 13,
      isbnNumber: '1848126476',
      bookPrice: 200.0,
      bookImage: 'f05cd198ac9335245e1fdffa793207a7.jpg',
      isIssued: 0,
      bookQty: 1
    },
    {
      key: 10,
      bookName: 'C++: The Complete Reference, 4th Edition',
      catKey: 5,
      authorKey: 14,
      isbnNumber: '007053246X',
      bookPrice: 142.0,
      bookImage: '36af5de9012bf8c804e499dc3c3b33a5.jpg',
      isIssued: 0,
      bookQty: 2
    },
    {
      key: 11,
      bookName: 'ASP.NET Core 5 for Beginners',
      catKey: 9,
      authorKey: 11,
      isbnNumber: 'GBSJ36344563',
      bookPrice: 422.0,
      bookImage: 'b1b6788016bbfab12cfd2722604badc9.jpg',
      isIssued: 0,
      bookQty: 5
    },
    {
      key: 12,
      bookName: 'Python Packages',
      catKey: 9,
      authorKey: 16,
      isbnNumber: '0367687771',
      bookPrice: 3034.0,
      bookImage: 'ba719639def504c64ebac89cdd0d0a85.jpg',
      isIssued: 0,
      bookQty: 25
    },
    {
      key: 13,
      bookName: 'Python All-in-One for Dummies',
      catKey: 9,
      authorKey: 18,
      isbnNumber: '9388991214',
      bookPrice: 700.0,
      bookImage: 'f4ba4705a075527dd6ff5bd83a7d7562.jpg',
      isIssued: 1,
      bookQty: 30
    }
  ];
  const bookMap = {};
  for (const item of booksData) {
    const doc = await Book.create({
      bookName: item.bookName,
      category: catMap[item.catKey],
      author: authorMap[item.authorKey],
      isbnNumber: item.isbnNumber,
      bookPrice: item.bookPrice,
      bookImage: item.bookImage,
      isIssued: item.isIssued,
      bookQty: item.bookQty
    });
    bookMap[item.key] = doc._id;
  }

  const studentsData = [
    { studentId: 'SID002', fullName: 'Anuj kumar', emailId: 'anujk@gmail.com', mobileNumber: '9865472555', status: 1 },
    { studentId: 'SID009', fullName: 'test', emailId: 'test@gmail.com', mobileNumber: '2359874527', status: 1 },
    { studentId: 'SID010', fullName: 'Amit', emailId: 'amit@gmail.com', mobileNumber: '8585856224', status: 1 },
    { studentId: 'SID011', fullName: 'Sarita Pandey', emailId: 'sarita@gmail.com', mobileNumber: '4672423754', status: 1 },
    { studentId: 'SID012', fullName: 'John Doe', emailId: 'john@test.com', mobileNumber: '1234569870', status: 1 },
    { studentId: 'SID013', fullName: 'Ajay Kumar Singh', emailId: 'ajay12@t.com', mobileNumber: '1231231230', status: 1 }
  ];
  const studentMap = {};
  for (const s of studentsData) {
    const doc = await Student.create({ ...s, password: 'Test@123' });
    studentMap[s.studentId] = doc._id;
  }

  await Counter.create({ _id: 'studentid', seq: 13 });

  const issuesData = [
    {
      book: bookMap[1],
      student: studentMap['SID002'],
      studentId: 'SID002',
      issuesDate: new Date('2025-01-13T11:12:40Z'),
      returnDate: new Date('2025-01-14T06:00:56Z'),
      returnStatus: 1,
      fine: 0,
      remark: 'NA'
    },
    {
      book: bookMap[7],
      student: studentMap['SID010'],
      studentId: 'SID010',
      issuesDate: new Date('2025-01-14T05:55:25Z'),
      returnDate: null,
      returnStatus: 0,
      fine: null,
      remark: 'NA'
    },
    {
      book: bookMap[1],
      student: studentMap['SID010'],
      studentId: 'SID010',
      issuesDate: new Date('2025-01-14T05:55:39Z'),
      returnDate: null,
      returnStatus: 0,
      fine: null,
      remark: 'NA'
    },
    {
      book: bookMap[1],
      student: studentMap['SID002'],
      studentId: 'SID002',
      issuesDate: new Date('2025-01-14T06:02:14Z'),
      returnDate: new Date('2025-01-14T06:03:36Z'),
      returnStatus: 1,
      fine: 0,
      remark: 'ds'
    },
    {
      book: bookMap[7],
      student: studentMap['SID012'],
      studentId: 'SID012',
      issuesDate: new Date('2025-01-17T14:16:31Z'),
      returnDate: null,
      returnStatus: 0,
      fine: null,
      remark: 'NA'
    },
    {
      book: bookMap[13],
      student: studentMap['SID013'],
      studentId: 'SID013',
      issuesDate: new Date('2025-01-17T14:24:47Z'),
      returnDate: new Date('2025-01-17T14:25:52Z'),
      returnStatus: 1,
      fine: 0,
      remark: 'NA'
    },
    {
      book: bookMap[13],
      student: studentMap['SID012'],
      studentId: 'SID012',
      issuesDate: new Date('2025-01-17T14:25:34Z'),
      returnDate: null,
      returnStatus: 0,
      fine: null,
      remark: 'NA'
    }
  ];
  await IssuedBook.insertMany(issuesData);
}

/**
 * Seed only if database has no admin record yet.
 */
async function seedIfEmpty() {
  const count = await Admin.countDocuments();
  if (count === 0) {
    await seedCollections();
    console.log('Auto-seeded sample library data (Admin: admin/Test@123, Student: test@gmail.com/Test@123)');
  }
}

if (require.main === module) {
  require('dotenv').config();
  const connectDB = require('../config/db');
  connectDB()
    .then(() => seedCollections())
    .then(() => {
      console.log('Seed completed successfully!');
      console.log('Admin Login -> Username: admin | Password: Test@123');
      console.log('User Login  -> Email: test@gmail.com | Password: Test@123');
      return mongoose.disconnect();
    })
    .catch((err) => {
      console.error('Seed failed:', err);
      process.exit(1);
    });
}

module.exports = { seedCollections, seedIfEmpty };
