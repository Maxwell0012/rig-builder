# 🖥️ RigBuilder: Intelligent PC Compatibility Engine

RigBuilder is a dynamic React application that allows users to simulate building a custom PC. It features a custom-built compatibility engine to prevent hardware bottlenecks and integrates third-party AI to provide professional, highly technical build analyses.

## ✨ Key Features

* **Custom Compatibility Engine:** Cross-references array object properties in real-time to detect socket mismatches (e.g., LGA1700 vs AM5), incompatible RAM types, and insufficient power supply wattage.
* **AI Build Analyst:** Integrates the Groq API (Llama 3.3 70B) to generate dynamic, personalized technical reviews of the user's selected parts, identifying specific CPU/GPU bottlenecks.
* **State Persistence:** Utilizes browser LocalStorage to ensure the user's cart and build configuration survive page refreshes.
* **Modern UI/UX:** Built with Tailwind CSS v4 for a fully responsive, dark-themed, sleek interface.

## 🛠️ Tech Stack

* **Frontend:** React 19, React Router DOM v7
* **Build Tool:** Vite
* **Styling:** Tailwind CSS v4
* **Third-Party APIs:** Groq Cloud API (Llama 3.3 70B)

## 🚀 Running the Project Locally

If you want to run this application on your local machine, follow these steps:

1. **Clone the repository:**
   ```bash
   git clone https://github.com/Maxwell0012/rig-builder.git
   ```

2. **Navigate to the directory:**
   ```bash
   cd rig-builder
   ```

3. **Install dependencies:**
   ```bash
   npm install
   ```

4. **Set up Environment Variables:**
   Create a `.env.local` file in the root directory and add your Groq API key:
   ```env
   VITE_GROQ_API_KEY=your_api_key_here
   ```

5. **Start the development server:**
   ```bash
   npm run dev
   ```

## 📈 Future Architecture Plans (V2)
While V1 is a client-side prototype, the planned V2 architecture includes a full-stack migration. This involves building a Node.js and Express backend that utilizes a CRON job and web scrapers to track live hardware prices from regional retailers. This historical data will be stored in a database to render dynamic price-drop graphs on the frontend.