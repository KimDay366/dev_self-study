import express from "express";
import swaggerUi from "swagger-ui-express";
import swaggerJSDoc from "swagger-jsdoc";
import userRouter from "./routes/user.js";
import productRouter from "./routes/product.js";

const app = express();
app.use(express.json());

// Swagger 설정
const options = {
  definition: {
    openapi: "3.0.0",
    info: {
      title: "Team Project API Docs",
      version: "1.0.0",
      description: "Swagger 문서 테스트",
    },
    servers: [{ url: "http://localhost:3000" }],
  },
  apis: ["./routes/*.js"], // Swagger 주석 읽을 위치
};

const swaggerSpec = swaggerJSDoc(options);
app.use("/api-docs", swaggerUi.serve, swaggerUi.setup(swaggerSpec));

app.use("/users", userRouter);
app.use("/products", productRouter);

app.listen(3000, () =>
  console.log("✅ Swagger 문서: http://localhost:3000/api-docs")
);
