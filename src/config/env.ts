import dotenv from "dotenv";

dotenv.config();

export const PORT = process.env.PORT || 3000;
export const API_KEY = process.env.OPENWEATHER_API_KEY as string;