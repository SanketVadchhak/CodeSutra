# CodeSutra 🧘‍♂️💻

**CodeSutra** is an AI-powered coding mentor application designed to help developers practice coding through personalized, vibe-based micro-projects. Whether you're feeling "Creative", "Zen", or "Hardcore", CodeSutra generates the perfect coding challenge for you.

## 🚀 Features

-   **AI-Powered Project Generation**: Uses **Google Gemini 2.0/3.0 Flash** to create unique coding tasks based on your selected "Vibe" and Tech Stack.
-   **Vibe-Based Learning**: Choose from vibes like *Creative*, *Zen*, *Scholarly*, *Chaos*, and more to tailor your practice session.
-   **Smart Code Review**: Get instant feedback on your code, including ratings, tips, and improved code snippets.
-   **Progress Tracking**: Track your completed projects, streaks, and skill growth with visual charts.
-   **Cloud Sync**: User profiles and history are securely stored in **Supabase (PostgreSQL)**, allowing access across devices.
-   **Weekly Insights**: AI-generated reports on your coding strengths and areas for improvement.

## 🛠️ Tech Stack

-   **Frontend**: React, TypeScript, Tailwind CSS, Vite
-   **Backend**: Node.js, Express
-   **Database**: Supabase (PostgreSQL), Prisma ORM
-   **AI Model**: Google Gemini 2.0 Flash / Pro
-   **Authentication**: JWT-based Auth

## 📦 Installation & Setup

### Prerequisites
-   Node.js 18+
-   A Google Gemini API Key
-   A Supabase Project (or local PostgreSQL)

### 1. Clone the Repository
```bash
git clone https://github.com/yourusername/codesutra.git
cd codesutra
```

### 2. Backend Setup
Navigate to the server directory and install dependencies:
```bash
cd server
npm install
```

Create a `.env` file in the `server` directory:
```env
DATABASE_URL="your_supabase_connection_string"
JWT_SECRET="your_super_secret_key"
GOOGLE_API_KEY="your_gemini_api_key"
GEMINI_MODEL="gemini-2.0-flash"
PORT=4000
```
*Note: You need a valid Google API key with quota. If you hit rate limits, try upgrading to a paid plan or waiting for the free tier reset.*

Run Database Migrations:
```bash
npx prisma db push
```

Start the Backend Server:
```bash
npm run dev
```
The server will start on `http://localhost:4000`.

### 3. Frontend Setup
Open a new terminal, navigate to the project root, and install dependencies:
```bash
cd ..  # if you are in server/
npm install
```

Start the Frontend:
```bash
npm run dev
```
The app will run on `http://localhost:3000`.

## 🤝 Contributing
Contributions are welcome! Please fork the repository and submit a pull request.

## 📄 License
MIT License
