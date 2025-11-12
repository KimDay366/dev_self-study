import express from "express";
const router = express.Router();


// ** 참고 ** 
// 항목을 한글로 적거나, 항목 설명에 괄호()로 되어 있는 경우는 
// 항목 명을 지정하고 값 설정은 하지 않음

// Product 전체 분류
// tags:
//   name : 요청 API 정보의 tags 값으로 사용
//   description : 분류 명칭 옆으로 태그 이름 나옴

/**
 * @swagger
 * tags:
 *   name: Product
 *   description: 상품 관리 API 설정
 */

// Product 요청 API 별 셋팅
// Product GET - 모든 상품 조회 
// 경로명 : 
//   요청 API 명 : 
//     summary : 해당 요청에 대한 제목
//     tags: [상단에 작성한 tags - name] 작성, 다른 태그일 경우 해당 태그 작성 가능
//     description: 해당 API를 눌렀을 떄 나오는 간략 설명
//     responses: (응답에 대한 정보 기재)
//       200: (요청 API에 따라 각각 응답 코드 작성 가능)
//         description: 작업 성공시 나올 메세지 작성
//         content: (response의 body를 받아오는 셋팅)
//           application/json: (요청에서 사용 할 언어 셋팅)
//             schema: (최 하단에 스키마를 작성하고 해당 내용을 사용)
//               type: array (여러 데이터를 보는 GET에서만 주로 사용)
//               items: 
//                 $ref: '#/components/schemas/설정한 모델명'

/**
 * @swagger
 * /products:
 *   get:
 *     summary: 모든 상품 조회 가능
 *     tags: [Product]
 *     description: 등록된 모든 상품을 조회합니다.
 *     responses:
 *       200:
 *         description: 성공적으로 상품 목록을 반환
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 $ref: '#/components/schemas/Product'
 */
router.get("/", (req, res) => {
  res.status(200).json([
    { id: "p-1", name: "코튼 실", price: 3500, stock: 100 },
    { id: "p-2", name: "울 실", price: 4900, stock: 50 },
  ]);
});

/**
 * @swagger
 * /products/{id}:
 *   get:
 *     summary: 특정 상품 조회
 *     tags: [Product]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: 상품의 ID
 *     responses:
 *       200:
 *         description: 성공적으로 상품 데이터를 반환
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Product'
 *       404:
 *         description: 상품을 찾을 수 없음
 */
router.get("/:id", (req, res) => {
  const { id } = req.params;
  res.status(200).json({ id, name: "코튼 실", price: 3500, stock: 100 });
});

/**
 * @swagger
 * /products:
 *   post:
 *     summary: 새로운 상품 등록
 *     tags: [Product]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/ProductInput'
 *     responses:
 *       201:
 *         description: 상품 등록 성공
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Product'
 */
router.post("/", (req, res) => {
  const newProduct = req.body;
  res.status(201).json({ id: "p-3", ...newProduct });
});

/**
 * @swagger
 * /products/{id}:
 *   patch:
 *     summary: 특정 상품 수정
 *     tags: [Product]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: 수정할 상품의 ID
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/ProductInput'
 *     responses:
 *       200:
 *         description: 상품 수정 성공
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Product'
 *       404:
 *         description: 상품을 찾을 수 없음
 */
router.patch("/:id", (req, res) => {
  const { id } = req.params;
  const updated = req.body;
  res.status(200).json({ id, ...updated });
});

/**
 * @swagger
 * /products/{id}:
 *   delete:
 *     summary: 특정 상품 삭제
 *     tags: [Product]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: 삭제할 상품의 ID
 *     responses:
 *       200:
 *         description: 상품 삭제 성공
 *       404:
 *         description: 상품을 찾을 수 없음
 */
router.delete("/:id", (req, res) => {
  const { id } = req.params;
  res.status(200).json({ message: `Product ${id} deleted successfully` });
});

/**
 * @swagger
 * components:
 *   schemas:
 *     Product:
 *       type: object
 *       properties:
 *         id:
 *           type: string
 *           example: "p-123"
 *         name:
 *           type: string
 *           example: "코튼 실"
 *         price:
 *           type: number
 *           example: 3500
 *         stock:
 *           type: integer
 *           example: 100
 *     ProductInput:
 *       type: object
 *       required: [name, price, stock]
 *       properties:
 *         name:
 *           type: string
 *           example: "울 실"
 *         price:
 *           type: number
 *           example: 4900
 *         stock:
 *           type: integer
 *           example: 50
 */

export default router;
