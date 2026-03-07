
import express from "express";
import cors from "cors";
import path from "path";
import { fileURLToPath } from "url";
import { connectDB } from "./config/db.js";
import foodRouter from "./routes/foodRoute.js";
import userRouter from "./routes/userRoute.js";
import cartRouter from "./routes/cartRoute.js";
import "dotenv/config";
import orderRouter from "./routes/orderRoute.js";


const app = express();
const port = process.env.PORT || 4001;

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

app.use(express.json());
app.use(cors());

connectDB();

app.use("/api/food", foodRouter);
app.use("/images", express.static(path.join(__dirname, "uploads")));
app.use("/api/user",userRouter )
app.use("/api/cart",cartRouter)
app.use("/api/order",orderRouter)


app.get("/", (req, res) => {
  res.send("API Working");
});

const server = app.listen(port, "0.0.0.0", () => {
  console.log(`Server started on http://localhost:${port}`);
});

server.on("error", (e) => {
  console.error("HTTP server failed to start:", e?.message || e);
});

// Return JSON for common upload/body parsing errors (instead of HTML)
app.use((err, req, res, next) => {
  if (!err) return next();

  const message = err?.message || "Request error";
  const isUploadParseError =
    message.toLowerCase().includes("multipart") ||
    message.toLowerCase().includes("malformed part header") ||
    err?.name === "MulterError";

  if (isUploadParseError) {
    return res.status(400).json({
      success: false,
      message:
        "Invalid upload request. Use multipart/form-data and send file field named 'image'. Do not manually set the Content-Type boundary.",
      error: message,
    });
  }

  return res.status(500).json({ success: false, message, error: message });
});