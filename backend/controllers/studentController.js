const Student =
require("../models/Student");

const addStudent =
async (req, res) => {

  try {

    const student =
    new Student(req.body);

    await student.save();

    res.status(201).json({

      message: "Student Added"

    });

  }

  catch(error){

    res.status(500).json(error);

  }

};

const getStudents =
async (req, res) => {

  try {

    const students =
    await Student.find();

    res.status(200).json(students);

  }

  catch(error){

    res.status(500).json(error);

  }

};

module.exports = {

  addStudent,
  getStudents

};