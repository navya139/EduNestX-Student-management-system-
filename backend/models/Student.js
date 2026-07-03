const mongoose = require("mongoose");

const studentSchema = new mongoose.Schema({

  name: {
    type: String,
    required: true
  },

  rollNo: {
    type: Number,
    required: true
  },

  marks: {
    type: Number,
    required: true
  },

  attendance: {
    type: Number,
    required: true
  },

  feeStatus: {
    type: String,
    required: true
  }

});

module.exports =
mongoose.model("Student", studentSchema);