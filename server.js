const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const multer = require('multer');
const path = require('path');

const app = express();

app.use(cors());
app.use(express.json());
app.use('/uploads', express.static('uploads'));

// MongoDB connection
mongoose.connect('mongodb+srv://divyanshupatel15243:letsdoit@students.k56g5ja.mongodb.net/studentdb?retryWrites=true&w=majority');

// Student Schema
const studentSchema = new mongoose.Schema({
  name: String,
  gender: String,
  subject: String,
  image: String
});

const Student = mongoose.model('Student', studentSchema);

// Multer configuration for image upload
const storage = multer.diskStorage({
  destination: './uploads/',
  filename: (req, file, cb) => {
    cb(null, Date.now() + path.extname(file.originalname));
  }
});

const upload = multer({ storage });

// Routes
// Create - Add new student
app.post('/api/students', upload.single('image'), async (req, res) => {
  try {
    const student = new Student({
      name: req.body.name,
      gender: req.body.gender,
      subject: req.body.subject,
      image: req.file ? req.file.filename : null
    });
    await student.save();
    res.json(student);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

// Read - Get all students
app.get('/api/students', async (req, res) => {
  try {
    const students = await Student.find();
    res.json(students);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

// Read - Get single student by ID
app.get('/api/students/:id', async (req, res) => {
  try {
    const student = await Student.findById(req.params.id);
    if (!student) {
      return res.status(404).json({ error: 'Student not found' });
    }
    res.json(student);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

// Update - Update student by ID
app.put('/api/students/:id', upload.single('image'), async (req, res) => {
  try {
    const updateData = {
      name: req.body.name,
      gender: req.body.gender,
      subject: req.body.subject
    };
    
    if (req.file) {
      updateData.image = req.file.filename;
    }
    
    const student = await Student.findByIdAndUpdate(
      req.params.id,
      updateData,
      { new: true }
    );
    
    if (!student) {
      return res.status(404).json({ error: 'Student not found' });
    }
    
    res.json(student);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

// Delete - Delete student by ID
app.delete('/api/students/:id', async (req, res) => {
  try {
    const student = await Student.findByIdAndDelete(req.params.id);
    if (!student) {
      return res.status(404).json({ error: 'Student not found' });
    }
    res.json({ message: 'Student deleted successfully' });
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));