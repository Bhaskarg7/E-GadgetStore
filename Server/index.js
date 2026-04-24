const express = require("express");
// const mongoose = require("mongoose");
const connectDB = require('./config/db');
const dotenv = require('dotenv');
const bodyParser = require("body-parser");

dotenv.config();
connectDB();


const app = express();
const cors = require("cors");

app.use(cors());


// mongoose
//   .connect("mongodb://localhost:27017/Jan2025")
//   .then(console.log("Successfully connected to mongoDB"))
//   .catch((err) => console.log(err));

app.use(express.json());

const routes = require("./Routes/student_table_route");
const contactRoutes = require("./Routes/contact_route");
const userRoutes = require('./Routes/user_route');
const authRoutes = require('./Routes/auth_route');
const productRoutes = require("./Routes/product_route");
const paymentRoutes = require("./Routes/payment");
// const orderRoutes = require("./Routes/orders");
// const orderRoutes = require("./Routes/orderRoutes");
// app.use("/api/orders", orderRoutes);
const orderRoutes = require("./Routes/orderRoutes");

app.use("/api/payment", paymentRoutes);
app.use("/api/orders", orderRoutes);



app.use("/", routes);
app.use("/Contact", contactRoutes);
app.use('/api', userRoutes);
app.use('/api/auth', authRoutes);
app.use("/api", productRoutes);


const PORT = 8000;
app.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`));
