const studentTableControl = require("../Model/students_table_model");

const postStudentData = async (req, res) => {
  const { name, email, marks } = req.body;
  try {
    const data = new studentTableControl({ name, email, marks });
    const userData = await data.save();
    res.status(200).send(data);
  } catch (error) {
    console.log(error);
    res.status(400).send(error);
  }
};

const getStudentData = async (req, res) => {
  try {
    const data = await studentTableControl.find();
    res.status(200).send(data);
  } catch (err) {
    console.log(err);
    res.status(400).send(err);
  }
};
module.exports = { postStudentData, getStudentData };
