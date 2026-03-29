const express = require("express");
const cors = require("cors");
const bodyParser = require("body-parser");

const app = express();

app.use(cors());
app.use(bodyParser.json());

const authRoutes = require("./routes/auth");
const appointmentRoutes = require("./routes/appointment");

app.use("/api/auth", authRoutes);
app.use("/api/appointments", appointmentRoutes);

app.listen(5000, () => {
  console.log("Server running on port 5000");
});