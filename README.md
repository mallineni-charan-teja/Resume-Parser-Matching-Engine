# MERN Stack Resume Parser & Matching Engine

## Project Structure
This repository contains a full-stack web application designed for recruiters to parse resumes, manage job postings, and match candidates efficiently.

### Tech Stack
- **Frontend**: React (Vite), TailwindCSS, React Router, Axios
- **Backend**: Node.js, Express.js
- **Database**: MongoDB (Mongoose)
- **Parsing**: pdf-parse, mammoth

## Setup Instructions

### 1. Prerequisites
- Node.js (v18+)
- MongoDB running locally or a MongoDB Atlas URI

### 2. Backend Setup
```bash
cd backend
npm install
```

Create a `.env` file in the `backend` directory:
```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/resume-parser
JWT_SECRET=your_super_secret_jwt_key
```

Start the backend server:
```bash
npm run dev # (requires nodemon) or node server.js
```

### 3. Frontend Setup
```bash
cd frontend
npm install
```

Start the frontend server:
```bash
npm run dev
```

## Features
- **Authentication**: JWT based user login/signup
- **Resume Upload**: Drag and drop PDF/DOCX files
- **Automated Parsing**: Extracts text from files and identifies key skills
- **Job Management**: Create job postings with required skills
- **Smart Matching Algorithm**: Calculates compatibility scores between candidates and jobs
- **Modern UI**: Clean, responsive interface built with TailwindCSS and Lucide Icons
