const express = require("express");
const cors = require("cors");
const helmet = require("helmet");

const connectDB = require("./config/db");
const noteRoutes = require("./routes/noteRoutes");

const {
    notFound,
    errorHandler
} = require("./middleware/errorMiddleware");

const app = express();
const clientUrl = (process.env.CLIENT_URL || "http://localhost:5173")
    .replace(/\/+$/, "");

app.use(helmet());

app.use(cors({
    origin: clientUrl
}));

app.use(express.json({ limit: "10kb" }));

app.get("/api/health", (req, res) => {
    res.status(200).json({
        success: true,
        message: "API is running"
    });
});

app.use("/api/notes", async (req, res, next) => {
    try {
        await connectDB();
        next();
    } catch (error) {
        next(error);
    }
}, noteRoutes);

app.use(notFound);
app.use(errorHandler);

module.exports = app;