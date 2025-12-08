// middleware/errorHandler.js
// 📌 ESM 버전 공통 에러 핸들러

export function notFoundHandler(req, res, next) {
  res.status(404).json({ message: "요청하신 리소스를 찾을 수 없습니다." });
}

export function errorHandler(err, req, res, next) {
  console.error("🔥 Error:", err.message);
  console.error(err.stack);

  res.status(err.statusCode || 500).json({
    message: err.message || "서버 내부 오류가 발생했습니다.",
  });
}
