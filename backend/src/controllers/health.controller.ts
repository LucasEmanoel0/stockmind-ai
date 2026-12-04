import type  { Request, Response } from "express";
import type { HealthService } from "../services/health.service.js";



export class HealthController {

    private healthService: HealthService;

    constructor(serviceReceived:HealthService){
        this.healthService = serviceReceived;
    }

    getHealthStatus = (req: Request, res: Response) => {
        const status = this.healthService.getStatus();
        res.status(200).json(status);
    }  }