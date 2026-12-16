const mongoose = require("mongoose");
const Student = require("../models/Student");

// POST /api/students
exports.createStudent = async (req, res, next) => {
  try {
    const { fullName, email, phoneNumber, course } = req.body;
    const missingFields = [];

    if (!fullName || !String(fullName).trim()) missingFields.push("Name");
    if (!email || !String(email).trim()) missingFields.push("Email");
    if (!phoneNumber || !String(phoneNumber).trim()) missingFields.push("Phone number");
    if (!course || !String(course).trim()) missingFields.push("Course");

    if (missingFields.length) {
      return res.status(400).json({
        success: false,
        message: `${missingFields.join(", ")} ${missingFields.length === 1 ? "is" : "are"} required`
      });
    }

    const student = await Student.create(req.body);
    return res.status(201).json({
      success: true,
      message: "Student created successfully",
      data: student
    });
  } catch (error) {
    next(error);
  }
};

// GET /api/students
exports.getAllStudents = async (req, res, next) => {
  try {
    const students = await Student.find().sort({ createdAt: -1 });
    return res.status(200).json({
      success: true,
      message: "Students retrieved successfully",
      count: students.length,
      data: students
    });
  } catch (error) {
    next(error);
  }
};

// GET /api/students/:id
exports.getStudentById = async (req, res, next) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) {
      return res.status(400).json({ success: false, message: "Invalid student ID" });
    }

    const student = await Student.findById(req.params.id);
    if (!student) {
      return res.status(404).json({ success: false, message: "Student not found" });
    }

    return res.status(200).json({
      success: true,
      message: "Student retrieved successfully",
      data: student
    });
  } catch (error) {
    next(error);
  }
};

// PUT /api/students/:id
exports.updateStudent = async (req, res, next) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) {
      return res.status(400).json({ success: false, message: "Invalid student ID" });
    }

    const student = await Student.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );

    if (!student) {
      return res.status(404).json({ success: false, message: "Student not found" });
    }

    return res.status(200).json({
      success: true,
      message: "Student updated successfully",
      data: student
    });
  } catch (error) {
    next(error);
  }
};

// DELETE /api/students/:id
exports.deleteStudent = async (req, res, next) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) {
      return res.status(400).json({ success: false, message: "Invalid student ID" });
    }

    const student = await Student.findByIdAndDelete(req.params.id);
    if (!student) {
      return res.status(404).json({ success: false, message: "Student not found" });
    }

    return res.status(200).json({
      success: true,
      message: "Student deleted successfully",
      data: student
    });
  } catch (error) {
    next(error);
  }
};