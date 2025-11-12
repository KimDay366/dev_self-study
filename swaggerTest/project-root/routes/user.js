import express from "express";
const router = express.Router();

/**
 * @swagger
 * tags:
 *   name: User
 *   description: 유저 관리 API
 */

/**
 * @swagger
 * /users:
 *   get:
 *     summary: 모든 유저 조회
 *     tags: [User]
 *     description: 데이터베이스에 저장된 모든 유저 목록을 반환합니다.
 *     responses:
 *       200:
 *         description: 성공적으로 유저 목록 반환
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 $ref: '#/components/schemas/User'
 */
router.get("/", (req, res) => {
  res.status(200).json([
    { id: "uuid-1", name: "Kim JS", email: "js@example.com" },
    { id: "uuid-2", name: "Lee MJ", email: "mj@example.com" },
  ]);
});

/**
 * @swagger
 * /users/{id}:
 *   get:
 *     summary: 특정 유저 조회
 *     tags: [User]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: 유저의 ID
 *     responses:
 *       200:
 *         description: 성공적으로 유저 데이터 반환
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/User'
 *       404:
 *         description: 유저를 찾을 수 없음
 */
router.get("/:id", (req, res) => {
  const { id } = req.params;
  res.status(200).json({ id, name: "Kim JS", email: "js@example.com" });
});

/**
 * @swagger
 * /users:
 *   post:
 *     summary: 새로운 유저 생성
 *     tags: [User]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/UserInput'
 *     responses:
 *       201:
 *         description: 유저 생성 성공
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/User'
 */
router.post("/", (req, res) => {
  const newUser = req.body;
  res.status(201).json({ id: "uuid-3", ...newUser });
});

/**
 * @swagger
 * /users/{id}:
 *   patch:
 *     summary: 특정 유저 수정
 *     tags: [User]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: 수정할 유저의 ID
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/UserInput'
 *     responses:
 *       200:
 *         description: 유저 정보 수정 성공
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/User'
 *       404:
 *         description: 해당 유저를 찾을 수 없음
 */
router.patch("/:id", (req, res) => {
  const { id } = req.params;
  const updatedUser = req.body;
  res.status(200).json({ id, ...updatedUser });
});

/**
 * @swagger
 * /users/{id}:
 *   delete:
 *     summary: 특정 유저 삭제
 *     tags: [User]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: 삭제할 유저의 ID
 *     responses:
 *       200:
 *         description: 유저 삭제 성공
 *       404:
 *         description: 유저를 찾을 수 없음
 */
router.delete("/:id", (req, res) => {
  const { id } = req.params;
  res.status(200).json({ message: `User ${id} deleted successfully` });
});

/**
 * @swagger
 * components:
 *   schemas:
 *     User:
 *       type: object
 *       properties:
 *         id:
 *           type: string
 *           example: "uuid-1234"
 *         name:
 *           type: string
 *           example: "Kim JS"
 *         email:
 *           type: string
 *           example: "js@example.com"
 *     UserInput:
 *       type: object
 *       required: [name, email]
 *       properties:
 *         name:
 *           type: string
 *           example: "Kim JS"
 *         email:
 *           type: string
 *           example: "js@example.com"
 */

export default router;
