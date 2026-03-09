# ❤️ AlphaDate – React + Spring Boot Dating App

**AlphaDate** is a full-stack dating application built with **React + Vite** on the frontend and **Spring Boot** on the backend.
The app includes a simple **compatibility matching algorithm** that calculates a match percentage based on **age, location, and shared interests**.

This project demonstrates how a modern frontend can interact with a RESTful backend to perform real-time profile matching.

---

# ✨ Features

* 👤 **User Profile Creation**
  Users can enter profile details such as name, age, gender, location, interests, and optional photo or bio.

* 💘 **Compatibility Matching**
  The backend calculates a **compatibility score** using profile attributes and shared interests.

* ⚡ **Real-Time Matching**
  The React frontend sends profile data to a Spring Boot **REST API endpoint** and receives the best match.

* 📊 **Match Result Display**
  The app displays a **match card** with the matched profile and compatibility percentage.

---

# 🛠 Tech Stack

### Frontend

* React
* TypeScript
* Vite
* Tailwind CSS

### Backend

* Spring Boot
* Spring Web
* Spring Data JPA

### Database

* H2 In-Memory Database

---

# ⚙️ How It Works

1. The user fills out a **profile form** in the React application.
2. The frontend sends the profile data to the backend using the **`/api/match` REST endpoint**.
3. The Spring Boot backend retrieves **sample profiles stored in the H2 database**.
4. A **compatibility algorithm** evaluates profiles based on:

   * Age similarity
   * Location
   * Shared interests
5. The backend returns the **best match with a compatibilityScore**.
6. The frontend displays the matched profile and percentage.

---

# 🚀 Running the Project Locally

## Backend (Spring Boot)

1. Open the **demo** folder in your IDE.

2. Ensure you have:

* **Java 17+**
* **Maven**

3. Run the main class:

```java id="5y9u4x"
com.example.demo.DemoApplication
```

The backend will start at:

```id="qf2l8t"
http://localhost:8080
```

It uses an **H2 in-memory database** for storing sample profiles.

---

## Frontend (React)

From the project root:

### Install dependencies

```bash id="l1x4zn"
npm install
```

### Start the development server

```bash id="v6sbrf"
npm run dev
```

Open the application in your browser:

```id="s6c5u8"
http://localhost:5173
```

You will see:

* Landing / marketing page
* Profile creation form
* Matching loading screen
* Result card with compatibility percentage

---

# 🔮 Future Improvements

* Add **real user authentication**
* Store profiles in a **persistent database (MySQL/PostgreSQL)**
* Implement **real-time chat**
* Improve the compatibility algorithm with **machine learning**

---

# 📜 License

This project is intended for **personal and educational use only**.

The source code is shared for learning purposes and should not be used for commercial applications without permission.
