import { Router } from "express";
import { HealthController } from "../controllers/health.controller.js";

const healthControllerInstance = new HealthController();

const router = Router()

router.get("/", healthControllerInstance.getHealthStatus);

export default router;