# Patel (Mental Distress & Health Assessment)
## AI-powered Mobile App for Mental Health Screening

**PROBLEM:**
India faces a 70–92% mental health treatment gap, with rural services severely constrained, with <1 psychiatrist per 100,000 people.

**SOLUTION:**
A scalable AI-powered mental health screening app that enables early identification of common mental health disorders. Supports timely referral, equitable access, and standardized screening at scale.

**APPROACH:**
Mobile-first, multilingual, offline-first screening using validated instruments + spontaneous speech. Multimodal AI models trained on diverse participants, with psychiatrist-reviewed gold labels.

## 🌟 Features
- **User Authentication:** Secure JWT-based registration and login.
- **Mood Tracking:** Daily mood and stress level logging with data visualization (Charts).
- **AI Sentiment Analysis:** Journal entries are analyzed by OpenAI for sentiment and risk level.
- **AI Chatbot:** An empathetic virtual assistant offering support and coping strategies.
- **Admin Dashboard:** Admins can view user statistics and high-risk alerts.
- **Emergency Helpline:** Built-in section for immediate crisis support.

## 🛠 Tech Stack
- **Frontend:** React.js, Vite, React Router, Recharts, Lucide Icons, Axios.
- **Backend:** Node.js, Express.js.
- **Database:** MongoDB (via Mongoose).
- **AI Integration:** OpenAI API.
- **Security:** bcryptjs (Password hashing), jsonwebtoken (JWT).

## 🚀 Setup Instructions

### Prerequisites
- Node.js (v18+ recommended)
- MongoDB (Running locally on `mongodb://localhost:27017` or a MongoDB Atlas URI)
- OpenAI API Key

### 1. Backend Setup
1. Open a terminal and navigate to the `backend` directory:
   ```bash
   cd backend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Configure Environment Variables:
   Open `backend/.env` and update the `OPENAI_API_KEY` with your actual key.
   ```env
   PORT=5000
   MONGODB_URI=mongodb://localhost:27017/mental_health_platform
   JWT_SECRET=super_secret_jwt_key_here
   OPENAI_API_KEY=your_openai_api_key_here
   FRONTEND_URL=http://localhost:5173
   ```
4. Start the backend server:
   ```bash
   npm run dev
   ```
   *The server will run on http://localhost:5000*

### 2. Frontend Setup
1. Open a new terminal and navigate to the `frontend` directory:
   ```bash
   cd frontend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the Vite development server:
   ```bash
   npm run dev
   ```
   *The client will run on http://localhost:5173*

## 🌐 Deployment Guide
1. **Backend:** Deploy the `backend` folder to services like Render, Heroku, or AWS EC2. Ensure that `.env` variables are stored safely in the platform's secret manager.
2. **Database:** Create a managed cluster on MongoDB Atlas and update the `MONGODB_URI` environment variable.
3. **Frontend:** Run `npm run build` in the `frontend` directory. Deploy the resulting `dist` folder to Vercel, Netlify, or Firebase Hosting.

## 🔮 Future Vision
1. **Empowering Non-Physician Health Workers:** Enabling non-physician health workers at point of care to conduct standardized mental health screening in real-world settings.
2. **Scalable Deployment:** Building India-ready multimodal workflows for scalable deployment and integration.
3. **Real-Time Integration:** Firebase notifications for immediate emergency referral interventions.
