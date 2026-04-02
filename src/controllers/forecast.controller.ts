import { Request, Response } from "express";
import { getForecast } from "../services/weather.service";

type ForecastItem = {
  date: string;
  temp: number;
};

export const forecastController = async (req: Request, res: Response) => {
  const city = req.query.city as string;
  const format = req.query.format as string;

  if (!city) {
    return res.status(400).json({ error: "City is required" });
  }

  try {
    const data: ForecastItem[] = await getForecast(city);

    if (format === "html") {
      let output = `<h3>Weather Forecast (${city})</h3><pre>`;

      data.forEach((item) => {
        const date = new Date(item.date).toDateString();
        output += `${date.padEnd(20)} ${item.temp.toFixed(2)}°C\n`;
      });

      output += `</pre>`;
      return res.send(output);
    }

    if (format === "text") {
      let output = `Weather Forecast (${city}):\n\n`;

      data.forEach((item) => {
        const date = new Date(item.date).toDateString();
        output += `${date}: ${item.temp.toFixed(2)}°C\n`;
      });

      return res.type("text/plain").send(output);
    }

    return res.json({
      city,
      forecast: data,
    });

  } catch (error: any) {
    if (error.message === "City not found") {
      return res.status(404).json({ error: error.message });
    }

    return res.status(500).json({ error: "Internal server error" });
  }
};