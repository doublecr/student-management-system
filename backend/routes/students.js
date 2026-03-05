const express = require('express');
const router = express.Router();
const Student = require('../models/Student');
const Payment = require('../models/payment');
const Module = require('../models/Module');

// Register a new student
router.post('/register', async (req, res) => {
  try {
    const { firstName, lastName, email, phoneNumber, address, dateOfBirth } = req.body;
    
    // Check if student already exists
    const existingStudent = await Student.findOne({ email });
    if (existingStudent) {
      return res.status(400).json({ message: 'Student already exists with this email' });
    }

    const student = new Student({
      firstName,
      lastName,
      email,
      phoneNumber,
      address,
      dateOfBirth,
    });

    await student.save();
    res.status(201).json({ message: 'Student registered successfully', student });
  } catch (error) {
    res.status(500).json({ message: 'Error registering student', error: error.message });
  }
});

// Get all students
router.get('/', async (req, res) => {
  try {
    const students = await Student.find().populate('selectedModule');
    res.json(students);
  } catch (error) {
    res.status(500).json({ message: 'Error fetching students', error: error.message });
  }
});

// Get student by ID
router.get('/:id', async (req, res) => {
  try {
    const student = await Student.findById(req.params.id).populate('selectedModule');
    if (!student) {
      return res.status(404).json({ message: 'Student not found' });
    }
    res.json(student);
  } catch (error) {
    res.status(500).json({ message: 'Error fetching student', error: error.message });
  }
});

// Pay registration fee
router.post('/:id/pay-registration', async (req, res) => {
  try {
    const student = await Student.findById(req.params.id);
    if (!student) {
      return res.status(404).json({ message: 'Student not found' });
    }

    if (student.registrationFeePaid) {
      return res.status(400).json({ message: 'Registration fee already paid' });
    }

    // Create payment record
    const payment = new Payment({
      student: student._id,
      amount: 50000, // Registration fee amount
      paymentType: 'registration',
      transactionId: 'TXN' + Date.now(),
    });

    await payment.save();

    // Update student
    student.registrationFeePaid = true;
    await student.save();

    res.json({ message: 'Registration fee paid successfully', payment });
  } catch (error) {
    res.status(500).json({ message: 'Error processing payment', error: error.message });
  }
});

// Select module
router.post('/:id/select-module', async (req, res) => {
  try {
    const { moduleId } = req.body;
    const student = await Student.findById(req.params.id);
    
    if (!student) {
      return res.status(404).json({ message: 'Student not found' });
    }

    if (!student.registrationFeePaid) {
      return res.status(400).json({ message: 'Please pay registration fee first' });
    }

    const module = await Module.findById(moduleId);
    if (!module) {
      return res.status(404).json({ message: 'Module not found' });
    }

    if (module.availableSeats <= 0) {
      return res.status(400).json({ message: 'No seats available in this module' });
    }

    student.selectedModule = moduleId;
    module.availableSeats -= 1;
    
    await student.save();
    await module.save();

    res.json({ message: 'Module selected successfully', student });
  } catch (error) {
    res.status(500).json({ message: 'Error selecting module', error: error.message });
  }
});

// Pay school fees
router.post('/:id/pay-school-fees', async (req, res) => {
  try {
    const student = await Student.findById(req.params.id).populate('selectedModule');
    
    if (!student) {
      return res.status(404).json({ message: 'Student not found' });
    }

    if (!student.selectedModule) {
      return res.status(400).json({ message: 'Please select a module first' });
    }

    if (student.schoolFeesPaid) {
      return res.status(400).json({ message: 'School fees already paid' });
    }

    // Create payment record
    const payment = new Payment({
      student: student._id,
      amount: student.selectedModule.fee,
      paymentType: 'school_fees',
      transactionId: 'TXN' + Date.now(),
    });

    await payment.save();

    // Update student
    student.schoolFeesPaid = true;
    await student.save();

    res.json({ message: 'School fees paid successfully', payment });
  } catch (error) {
    res.status(500).json({ message: 'Error processing payment', error: error.message });
  }
});

module.exports = router;