import express from "express";
import forecastRoutes from "./routes/forecast.routes";

const app = express();

app.use(express.json());
app.use("/api", forecastRoutes);

export default app;