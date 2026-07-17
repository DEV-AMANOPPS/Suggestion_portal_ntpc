require("dotenv").config();
const express = require("express");
const cors = require("cors");
const helmet = require("helmet");
const morgan = require("morgan");
const cookieParser = require("cookie-parser");
const rateLimit = require("express-rate-limit");

const connectDB = require("./config/db");
const { notFound, errorHandler } = require("./middleware/errorHandler");

const authRoutes = require("./routes/authRoutes");
const suggestionRoutes = require("./routes/suggestionRoutes");
const adminRoutes = require("./routes/adminRoutes");



const app = express();

app.use(helmet());
app.use(
  cors({
    origin: process.env.CLIENT_URL || "https://suggestion-portal-ntpc.vercel.app",
    credentials: true,
  })
);
app.use(express.json({ limit: "1mb" }));
app.use(cookieParser());
app.use(morgan(process.env.NODE_ENV === "production" ? "combined" : "dev"));

const globalLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 300,
});
app.use("/api", globalLimiter);

app.get("/api/health", (req, res) => {
  res.status(200).json({ success: true, message: "NTPC Suggestion Portal API is running." });
});

app.use("/api/auth", authRoutes);
app.use("/api/suggestions", suggestionRoutes);
app.use("/api/admin", adminRoutes);

app.use(notFound);
app.use(errorHandler);

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log("CLIENT_URL =", process.env.CLIENT_URL);
  console.log("NODE_ENV =", process.env.NODE_ENV);

  console.log(`Server running in ${process.env.NODE_ENV || "development"} mode on port ${PORT}`);
  connectDB();
});
