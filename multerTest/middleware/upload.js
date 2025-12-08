// middleware/upload.js
// 📌 Multer 이미지 업로드 (ESM)

import multer from "multer"; // ✅ npm으로 설치한 외부 모듈
import path from "path"; // ✅ Node 내장 모듈
import fs from "fs"; // ✅ Node 내장 모듈
import { fileURLToPath } from "url"; // ✅ Node 내장 모듈

// ESM에서 __dirname 대체
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// 업로드 폴더 설정 : 사용자가 쓰고자 하는 폴더가 없을 때 폴더 생성
const uploadDir = path.join(__dirname, "..", "uploads");
if (!fs.existsSync(uploadDir)) {
  fs.mkdirSync(uploadDir, { recursive: true });
}

// 저장소 설정
const storage = multer.diskStorage({
  destination(req, file, cb) {
    cb(null, uploadDir);
  },
  filename(req, file, cb) {
    const uniqueName = `${Date.now()}_${file.originalname}`;
    cb(null, uniqueName);
  },
});

// 이미지 파일만 허용
function imageFileFilter(req, file, cb) {
  if (!file.mimetype.startsWith("image/")) {
    return cb(new Error("이미지 파일만 업로드할 수 있습니다."), false);
  }
  cb(null, true);
}

const upload = multer({
  storage,
  fileFilter: imageFileFilter,
  limits: { fileSize: 5 * 1024 * 1024 },
});

export const uploadUserImage = upload.single("image");
