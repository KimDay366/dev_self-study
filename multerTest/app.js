// app.js
// 📌 Express + ESM 버전 서버 엔트리 파일

import express from "express";
import path from "path";
import morgan from "morgan";
import userRouter from "./routes/userRouter.js";
import imgRouter from "./routes/imgRouter.js";
import { notFoundHandler, errorHandler } from "./middleware/errorHandler.js";
import { fileURLToPath } from "url";
import combinedRouter from "./routes/combinedRouter.js";

// __dirname 대체
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = process.env.PORT || 3000;

// 미들웨어
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(morgan("dev"));

// 정적 파일 제공 (/uploads)
app.use("/uploads", express.static(path.join(__dirname, "uploads")));

// 라우터 등록
app.use("/api/users", userRouter);
app.use("/api/images", imgRouter);
app.use("/api/combined", combinedRouter);

// 404 & Error handler
app.use(notFoundHandler);
app.use(errorHandler);

app.listen(PORT, () => {
  console.log(`🚀 Server running at http://localhost:${PORT}`);
});
