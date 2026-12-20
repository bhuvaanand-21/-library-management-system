# Online Library Management System (MERN Stack - MCA Sem 1)

This project is a complete **MERN Stack** (**MongoDB, Express.js, React.js, Node.js**) implementation of the reference **Online Library Management System** (`Online-Library-Management-System-PHP.zip`), keeping the exact same Admin and Student (User) modules, workflows, sample data, and UI layout.

---

## 1. Tech Stack

- **Database:** MongoDB (with Mongoose ODM)
- **Backend:** Node.js + Express.js + JWT Authentication + bcryptjs + Multer (book cover uploads)
- **Frontend:** React.js (Vite) + React Router DOM + Axios + Bootstrap 3 & Font Awesome

---

## 2. Database Mapping (Reference SQL -> MongoDB Collections)

| Reference MySQL Table | MongoDB Collection | Key Fields |
|---|---|---|
| `admin` | `admins` | `fullName`, `adminEmail`, `userName`, `password` (bcrypt) |
| `tblstudents` | `students` | `studentId` (`SID002`..), `fullName`, `emailId`, `mobileNumber`, `password`, `status` (`1`=Active, `0`=Blocked) |
| `tblcategory` | `categories` | `categoryName`, `status` (`1`=Active, `0`=Inactive) |
| `tblauthors` | `authors` | `authorName` |
| `tblbooks` | `books` | `bookName`, `category` (ref), `author` (ref), `isbnNumber`, `bookPrice`, `bookImage`, `bookQty`, `isIssued` |
| `tblissuedbookdetails` | `issuedbooks` | `book` (ref), `student` (ref), `studentId`, `issuesDate`, `returnDate`, `returnStatus`, `fine`, `remark` |
| `studentid.txt` | `counters` | Auto-generates sequential `SID014`, `SID015`, ... on student signup |

---

## 3. Step-by-Step Setup & Run Guide

### Step 1: Configure MongoDB
Make sure **MongoDB** is running locally (`mongodb://127.0.0.1:27017/library`) or put your **MongoDB Atlas** connection string in `backend/.env`:
```env
PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/library
JWT_SECRET=olms_mca_sem1_secret_key_2026
CLIENT_URL=http://localhost:5173
```

### Step 2: Install Backend Dependencies & Seed Database
Open a terminal in `backend/`:
```bash
cd "d:\MCA SEM 1\online-library-management-system\backend"
npm install
npm run seed
npm run dev
```
Backend API runs at `http://localhost:5000`.

### Step 3: Install Frontend Dependencies & Run React App
Open a second terminal in `frontend/`:
```bash
cd "d:\MCA SEM 1\online-library-management-system\frontend"
npm install
npm run dev
```
Frontend runs at `http://localhost:5173`.

---

## 4. Default Login Credentials (from Reference Project)

- **User / Student Login (`http://localhost:5173/`):**
  - **Email:** `test@gmail.com`
  - **Password:** `Test@123`
- **Admin Login (`http://localhost:5173/admin-login`):**
  - **Username:** `anand`
  - **Password:** `anand@12345`

---

## 5. Features Implemented (Same-to-Same as Reference)

### Student / User Module
- Home page with 3-slide image carousel + User Login form
- User Signup with live email availability check & auto-generated Student ID (`SIDxxx`)
- Forgot Password recovery (using registered email + mobile number)
- User Dashboard (Books Listed, Books Not Returned Yet, Total Issued Books)
- Listed Books catalog with cover images, total quantity, and live available quantity
- Issued Books table with search, pagination, return status, and fine
- My Profile (view Student ID / status, update name & mobile) and Change Password

### Admin Module
- Admin Login & Dashboard (5 summary cards: Books Listed, Not Returned, Registered Users, Authors, Categories)
- Categories: Add, Manage (search/pagination), Edit, Delete, Active/Inactive status
- Authors: Add, Manage, Edit, Delete
- Books: Add (with cover image upload + live ISBN uniqueness check), Manage, Edit, Change Book Image, Delete
- Issue Books: Live lookup of Student ID (blocks if inactive) and Book ISBN/Title (shows available quantity), Issue Book with remark
- Manage Issued Books & Return Book: Student & Book details view, enter Fine, mark Returned
- Registered Students: Activate / Block students + view individual Student Book Issue History
- Admin Change Password
