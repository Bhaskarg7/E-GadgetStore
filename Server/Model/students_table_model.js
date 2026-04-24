const mongoose = require("mongoose");

const student_table_schema = mongoose.Schema({
  name: String,
  email: String,
  marks: Number,
});

module.exports = mongoose.model("StudentTable", student_table_schema);
