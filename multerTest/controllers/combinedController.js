// controllers/combinedController.js

import { createUser } from "./userController.js";

// ⭐ 이미지 업로드 + 유저 생성 자동 연결
export async function createUserWithImage(req, res, next) {
  try {
    // multer 통과 후 req.file 존재함
    if (!req.file) {
      return res.status(400).json({ message: "이미지가 필요합니다." });
    }

    // 업로드된 파일 경로를 body.image 에 끼워넣기!
    req.body.image = "/uploads/" + req.file.filename;

    // ⭐ 기존 userController의 createUser를 재사용
    return createUser(req, res, next);
  } catch (err) {
    next(err);
  }
}
