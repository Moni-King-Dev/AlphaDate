## AlphaDate – React + Spring Boot Dating App

AlphaDate is a full‑stack dating application built with **React + Vite** on the frontend and **Spring Boot + H2** on the backend. It features a **compatibility algorithm** that calculates a match percentage based on user age, location, and shared interests.

### Tech Stack
- **Frontend**: React, TypeScript, Vite, Tailwind CSS
- **Backend**: Spring Boot (Web, Spring Data JPA)
- **Database**: H2 in‑memory database

### How It Works
- The user fills out a profile (name, age, gender, location, interests, optional photo + bio) in the React app.
- The frontend calls a Spring Boot **`/api/match`** REST endpoint.
- The backend reads sample profiles stored in **H2**, runs a compatibility algorithm, and returns the best match with a **compatibilityScore**.

### Running the Project Locally
1. **Backend (Spring Boot)**
   - Open the `demo` folder in your IDE.
   - Make sure you have Java 17+ and Maven installed.
   - Run the main class `com.example.demo.DemoApplication`.
   - The backend will start on `http://localhost:8080` and use an in‑memory H2 database.

2. **Frontend (React)**
   - From the project root:
     - `npm install`
     - `npm run dev`
   - Open `http://localhost:5173` in your browser.

The app will show the marketing page, profile form, loading/matching screen, and then a result card with the matched profile and compatibility percentage.

