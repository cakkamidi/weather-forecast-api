import { Router } from "express";
import { forecastController } from "../controllers/forecast.controller";

const router = Router();

router.get("/forecast", forecastController);

export default router;