// routes/combinedRouter.js

import { Router } from "express";
import { uploadUserImage } from "../middleware/upload.js"; // 기존 multer 설정 재사용
import { createUserWithImage } from "../controllers/combinedController.js";

const router = Router();

// ⭐ 한 번에 이미지 업로드 + 유저 생성
router.post("/create-user-with-image", uploadUserImage, createUserWithImage);

export default router;
