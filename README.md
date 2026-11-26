# Weather Forecast API

A production-style backend service that fetches and processes weather data using the OpenWeather API.
Built with a clean architecture approach, including caching and multiple response formats.

---

## 🚀 Features

* 5-day weather forecast (1 temperature per day)
* Integration with external API (OpenWeather)
* In-memory caching (10 minutes TTL)
* Clean architecture (controller, service, utils separation)
* Multiple response formats:

  * JSON (default)
  * HTML (browser-friendly)
  * Plain text (CLI-friendly)
* Error handling for invalid input and API failures

---

## 🧱 Tech Stack

* Node.js
* TypeScript
* Express
* Axios
* Dotenv

---

## 📂 Project Structure

src/
├── controllers/      # Handle HTTP requests
├── services/         # Business logic & API calls
├── utils/            # Helper utilities (cache)
├── routes/           # API routes
├── config/           # Environment configuration
├── app.ts            # Express app setup
└── server.ts         # Entry point

---

## ⚙️ Setup & Installation

1. Clone the repository

2. Install dependencies
   npm install

3. Create `.env` file in root directory:
   OPENWEATHER_API_KEY=your_api_key_here
   PORT=3000

4. Run development server
   npm run dev

---

## 📡 API Endpoint

### Get 5-day forecast

GET /api/forecast?city=jakarta

---

## 🔄 Response Formats

### 1. JSON (default)

GET /api/forecast?city=jakarta

Response:
{
"city": "jakarta",
"forecast": [
{ "date": "2026-04-01", "temp": 32 },
...
]
}

---

### 2. HTML (browser-friendly)

GET /api/forecast?city=jakarta&format=html

---

### 3. Plain Text (CLI-style)

GET /api/forecast?city=jakarta&format=text

---

## 🧠 Design Decisions

* **Separation of concerns**
  Controllers handle HTTP, services handle business logic.

* **Caching strategy**
  Implemented in-memory cache with TTL to reduce redundant external API calls and improve performance.

* **Data simplification**
  Used maximum daily temperature to provide a simple and consistent output.

* **Flexible response format**
  Supports multiple formats depending on client needs (API, browser, CLI).

---

## ⚠️ Error Handling

* 400 → Missing city parameter
* 404 → City not found
* 500 → External API or server error

---

## 🔐 Environment Variables

* OPENWEATHER_API_KEY → API key from OpenWeather
* PORT → Server port

---