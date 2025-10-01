# Student Registration Form - MERN Stack

A simple student registration form built with MongoDB, Express.js, React, and Node.js.

## Features
- Student name input
- Gender selection with radio buttons
- Subject dropdown menu
- Image upload functionality

## Setup Instructions

### Backend Setup
1. Install dependencies:
   ```
   npm install
   ```

2. Start MongoDB service on your machine

3. Run the server:
   ```
   npm run dev
   ```

### Frontend Setup
1. Navigate to client directory:
   ```
   cd client
   ```

2. Start React app:
   ```
   npm start
   ```

## Usage
- Fill out the student form with name, gender, subject, and image
- Submit the form to save student data to MongoDB
- Images are stored in the uploads folder

## API Endpoints
- POST `/api/students` - Add new student
- GET `/api/students` - Get all students