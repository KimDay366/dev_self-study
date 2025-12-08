// controllers/imgController.js
// 📌 Multer 이미지 업로드 ESM

import path from "path";

export async function uploadImage(req, res, next) {
  try {
    if (!req.file) {
      return res.status(400).json({
        message: "이미지 파일이 필요합니다.(필드명: image)",
      });
    }

    const filePath = req.file.path;
    const publicPath = "/uploads/" + path.basename(filePath);

    res.status(201).json({
      message: "업로드 성공",
      fileName: req.file.filename,
      originalName: req.file.originalname,
      mimeType: req.file.mimetype,
      size: req.file.size,
      imagePath: publicPath,
    });
  } catch (err) {
    next(err);
  }
}
