# CodeScape — Full-Stack Coding Escape Room

**CodeScape** is an illustrated 2D coding escape-room adventure where players investigate mysterious rooms, discover hidden clues, repair broken Java programs in Debug Mode, solve algorithmic puzzles in Write Code Mode, and unlock hinged exit doors to escape.

---

## 1. Prerequisites

- **Node.js 22+** and **npm** (for the integrated Vite + Express + SQLite web runtime and Java AST Sandbox)
- **Java 17+** and **Apache Maven 3.9+** (for running the Java Spring Boot + H2 backend in `backend/`)
- **Docker** (optional, recommended for isolated container execution of untrusted Java submissions in Spring Boot mode)

---

## 2. Installation

1. Clone or extract the `CodeScape` project folder.
2. Install web and server dependencies from the project root:
   ```bash
   npm install
   ```
3. (Optional) Build and verify the Spring Boot backend:
   ```bash
   cd backend
   mvn clean test
   ```

---

## 3. How to Start the Application

### Option A: One-Click Windows Launcher
Double-click `run.bat` (or run `run.bat` from Command Prompt). It checks Node.js, Java, and Maven, installs missing packages, runs backend tests if Maven is present, and opens `http://localhost:3000`.

### Option B: Integrated Full-Stack Server (Port 3000)
```bash
npm run dev
```
This launches the Express API server, persistent SQLite database (`codescape.db`), sandboxed Java AST execution engine, and Vite React frontend on `http://localhost:3000`.

### Option C: Spring Boot + H2 + Docker Backend (Port 8080)
```bash
cd backend
mvn spring-boot:run
```
Ensure Docker Desktop/Engine is running with `eclipse-temurin:17-jdk-alpine` pulled (`docker pull eclipse-temurin:17-jdk-alpine`), or set `codescape.sandbox.docker-enabled=false` in `backend/src/main/resources/application.properties` for local `javac` execution.

---

## 4. How to Access the Application

- **Game Interface:** `http://localhost:3000`
- **Spring Boot REST API (when running `backend/`):** `http://localhost:8080/api`
- **H2 Database Console (when running `backend/`):** `http://localhost:8080/h2-console` (JDBC URL: `jdbc:h2:file:./data/codescape_db`, User: `sa`, Password: empty)

---

## 5. How to Stop the Server

Press `Ctrl + C` in the terminal window running the server and confirm termination if prompted.

---

## 6. Troubleshooting Common Errors

- **Port 3000 or 8080 already in use:** Stop the conflicting process or change `PORT` / `server.port`.
- **`java` or `mvn` not recognized:** Install JDK 17+ and Maven, then add their `bin/` directories to your system `PATH`.
- **Docker execution error in Spring Boot mode:** Start the Docker daemon and pull `eclipse-temurin:17-jdk-alpine`.
- **Resetting progress:** Open **Settings** on the CodeScape Home Screen and click **Reset Game Progress**.
