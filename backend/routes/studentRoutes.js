const express = require("express");

const router = express.Router();

const {

  addStudent,
  getStudents

} = require("../controllers/studentController");

router.post(
  "/add",
  addStudent
);

router.get(
  "/all",
  getStudents
);

module.exports = router;