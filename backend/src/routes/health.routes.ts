import { Router } from "express";
import { HealthController } from "../controllers/health.controller.js";
import { HealthService } from "../services/health.service.js";





const healthServiceInstance = new HealthService();
const healthControllerInstance = new HealthController(healthServiceInstance);
const router = Router()

router.get("/", healthControllerInstance.getHealthStatus);

export default router;