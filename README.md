# Tann Mann Foundation Monorepo

This repository contains the complete, production-grade source code for the Tann Mann Foundation project, generated to pixel-perfectly match the initial design references.

## Project Structure

```text
/
├── frontend/      # Next.js Web App (App Router + Tailwind CSS)
├── backend/       # Python FastAPI Backend
├── mobile/        # Flutter Mobile App (iOS & Android)
└── database/      # PostgreSQL Database Schema
```

---

## 1. Frontend Setup (Next.js)

The frontend is built with Next.js 14+ matching the `web.html` reference pixel-perfectly. It uses a custom Tailwind v4 configuration to implement the Material Design 3 color tokens.

### Requirements:
- Node.js 18+
- npm (or yarn/pnpm)

### Running Locally:
```bash
cd frontend
npm install
npm run dev
```

The web app will run on `http://localhost:3000`.

---

## 2. Backend Setup (FastAPI)

The backend is built with Python and FastAPI, featuring Pydantic validation and SQLAlchemy ORM.

### Requirements:
- Python 3.10+
- pip

### Running Locally:
```bash
cd backend
python3 -m venv venv
source venv/bin/activate
pip install -r requirements.txt
python -m uvicorn app.main:app --reload --host 0.0.0.0 --port 8000
```

The API will run on `http://localhost:8000`.
- API Docs (Swagger): `http://localhost:8000/docs`
- ReDoc: `http://localhost:8000/redoc`

### API Endpoint (`POST /submit`):
Expects the following JSON body:
```json
{
  "name": "Jane Doe",
  "email": "jane@example.com",
  "phone": "+1234567890"
}
```

---

## 3. Database Setup (PostgreSQL)

A native PostgreSQL database is used to persist user and campaign data via your local machine. The schema definitions are located in the `database/` directory.

### Requirements:
- PostgreSQL (`brew install postgresql` on macOS)

### Initialization and Schema Commands
To create the database and automatically generate the tables based on our SQL file, launch these exact commands in your terminal from the root folder:

```bash
# Enter the interactive postgres shell
psql postgres

# Create the specific app database inside the shell, then exit
CREATE DATABASE tannmann;
\q

# Apply the table schema & default goals natively using the sql file
psql tannmann < database/schema.sql
```

Once applied, standard start commands for the FastAPI backend will map to it seamlessly since the config defaults to `postgresql+psycopg2://localhost/tannmann`.

---

## 4. Mobile Setup (Flutter)

The mobile app is a cross-platform application matching the `mobile.html` reference, built utilizing Flutter's powerful declarative UI.

### Requirements:
- Flutter SDK (latest stable)
- Xcode (for iOS) and/or Android Studio (for Android)

### Running Locally:
```bash
cd mobile
flutter pub get

# To run on an connected device or emulator:
flutter run
```

---

## Extensibility & Architecture Notes
- **Modular Components:** UI components in both frontend and mobile are heavily modularized to maintain single-responsibility.
- **Form Handling:** Consistent form-handling logic (validation, loading states, success states) is replicated across web and mobile.
- **API Readiness:** Services (`/services/api.ts` in Next.js, and `lib/services/api_service.dart` in Flutter) currently point to mock implementations, but include well-documented segments that only need to be uncommented to switch to real network calls targeting the FastAPI backend.
