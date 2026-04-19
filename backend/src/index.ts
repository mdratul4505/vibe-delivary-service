import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import healthRouter from "./routes/health.js";

dotenv.config();

const app = express();
const port = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());
app.use("/api/health", healthRouter);

app.get("/api", (req, res) => {
  res.json({ message: "Vube Delivery backend is running" });
});

app.listen(port, () => {
  console.log(`Backend running on http://localhost:${port}`);
});
