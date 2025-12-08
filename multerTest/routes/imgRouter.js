// routes/imgRouter.js

import { Router } from "express";
import { uploadUserImage } from "../middleware/upload.js";
import { uploadImage } from "../controllers/imgController.js";

const router = Router();

router.post("/", uploadUserImage, uploadImage);

export default router;
