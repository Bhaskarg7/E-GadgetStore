const express = require("express");
const studentTableRoute = require("../Controller/student_table_controller");
const route = express.Router();

route.post("/postdata", studentTableRoute.postStudentData);
route.get("/getdata", studentTableRoute.getStudentData);

module.exports = route;
