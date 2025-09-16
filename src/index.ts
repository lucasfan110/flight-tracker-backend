import "dotenv/config";
import mongoose from "mongoose";
import express from "express";
import cors from "cors";
import authRoutes from "./routes/authRoutes";
import errorHandler from "./utils/errorHandler";
import shopRoutes from "./routes/shopRoutes";
import taskRoutes from "./routes/taskRoutes";

const app = express();

app.use(cors());
app.use(express.json());

app.use("/auth", authRoutes);
app.use("/shop", shopRoutes);
app.use("/tasks", taskRoutes);

const mongoDbUri = process.env.MONGO_DB_URL || "";
mongoose.connect(mongoDbUri).then(() => {
    console.log("Successfully connected to database!");
});
mongoose.connection.on("error", (err) => {
    console.error("Failed to connect to database!", err);
});

app.get("/", (req, res) => {
    res.send("Hi!!!");
});

// Error handling
app.use(errorHandler);

const PORT = Number(process.env.PORT) || 8000;
app.listen(PORT, () => {
    console.log(`Server running on localhost:${PORT}`);
});
