const express = require("express");
const dotenv = require("dotenv");
const cors = require("cors");
const connectDB=require("./src/config/db");
const authRoutes=require("./src/routes/auth.routes");
const userRoutes=require("./src/routes/user.routes");
const projectRoutes = require("./src/routes/project.routes");
const adminRoutes = require("./src/routes/admin.routes");
const adminProjectRoutes = require("./src/routes/adminProject.routes");
const errorHandler = require("./src/middlewares/error.middleware");
const seedAdmin = require("./src/utils/seedAdmin");
dotenv.config();
connectDB();
seedAdmin();


const app = express();

// Middlewares
app.use(cors());
app.use(express.json());

app.use("/api/auth", authRoutes);
app.use("/api/users",userRoutes);
app.use("/api/projects", projectRoutes);
app.use("/api/admin", adminRoutes);
app.use("/api/admin/projects", adminProjectRoutes);
app.use(errorHandler)


//test route
app.get("/", (req, res) => {
  res.json({ message: "SaaS Starter Backend Running 🚀" });
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
