const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");
const connectDB = require("./config/db");
const productRoutes = require("./Routes/product_route");

dotenv.config();
connectDB();

const app = express();
app.use(express.json());
app.use(cors());

app.use("/api", productRoutes);

const PORT = 8000;
app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));
