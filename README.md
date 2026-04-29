# Scaler Persona-Based AI Chatbot

A highly authentic persona-based AI chatbot built using Next.js and Google Gemini. This application allows users to interact with three distinct personalities from Scaler/InterviewBit: Anshuman Singh, Abhimanyu Saxena, and Kshitij Mishra.

## 🚀 Features

- **Three Authentic Personas**: Deeply researched system prompts for Anshuman, Abhimanyu, and Kshitij.
- **Persona Switching**: Seamlessly switch between personalities with a single click.
- **AI-Powered Conversations**: Powered by Google Gemini for highly engaging and context-aware responses.
- **Suggestion Chips**: Quick-start questions tailored to each persona.
- **Responsive UI**: Fully optimized for both mobile and desktop experiences.
- **Typing Indicators**: Smooth visual feedback during AI response generation.
- **Conversation Reset**: Reset the chat history whenever a persona is switched or manually.

## 🛠️ Tech Stack

- **Framework**: [Next.js 14](https://nextjs.org/) (App Router)
- **Styling**: [Tailwind CSS](https://tailwindcss.com/)
- **AI Engine**: [Google Gemini 1.5 Flash](https://ai.google.dev/)
- **Icons**: [Lucide React](https://lucide.dev/)
- **Deployment**: [Vercel](https://vercel.com/)

## 📦 Installation & Setup

1. **Clone the repository**
   ```bash
   git clone <your-repo-url>
   cd scaler-chatbot
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**
   Create a `.env.local` file in the root directory and add your Gemini API key:
   ```env
   GEMINI_API_KEY=your_gemini_api_key_here
   ```

4. **Run the development server**
   ```bash
   npm run dev
   ```
   Open [http://localhost:3000](http://localhost:3000) in your browser to see the result.

## 🧪 Deployment

The project is ready to be deployed on Vercel. Simply connect your GitHub repository to Vercel, and it will automatically handle the build and deployment process. Ensure you add your `GEMINI_API_KEY` to the Vercel environment variables.

## 📝 Documentation

- **Prompts**: Detailed explanation and annotation of the system prompts used can be found in [prompts.md](./prompts.md).
- **Reflection**: A reflection on the prompt engineering process and the GIGO principle is available in [reflection.md](./reflection.md).

---
Built as part of the Scaler Academy Assignment.
