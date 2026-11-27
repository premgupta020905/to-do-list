
const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");
const DbConnection = require("./databaseConnection");
const taskRoutes = require("./routes/taskRoutes");

dotenv.config();

const app = express();

app.use(cors());
app.use(express.json());

// Database Connection
DbConnection();

// Task Routes
app.use("/api/tasks", taskRoutes);

// Home Route
app.get("/", (req, res) => {
  res.status(200).json({
    message: "TODO API is running",
  });
});

const PORT = 8081;

app.listen(PORT, () => {
  console.log(`Server is runnig on port ${PORT}`);
});
