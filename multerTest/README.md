my-backend-sample/
├─ app.js                     # 서버 진입점
├─ package.json
├─ prisma/
│  ├─ schema.prisma           # Prisma 스키마 정의
│  └─ dev.db                  # (sqlite DB 파일, migrate 후 자동 생성)
├─ config/
│  └─ prismaClient.js         # Prisma Client 공용 인스턴스
├─ controllers/
│  ├─ userController.js       # User CRUD 로직
│  └─ imgController.js        # 이미지 업로드 로직
├─ routes/
│  ├─ userRouter.js           # /users 관련 라우터
│  └─ imgRouter.js            # /images 관련 라우터
├─ middleware/
│  └─ upload.js               # multer 설정 (이미지 업로드)
├─ uploads/                   # 업로드된 실제 이미지 파일 저장 폴더
└─ .gitignore                 # (선택) uploads, node_modules 등
