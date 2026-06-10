# 🎨 VisionMorph AI

[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](https://opensource.org/licenses/MIT)
[![React](https://img.shields.io/badge/React-19.0-blue?logo=react&logoColor=white)](https://react.dev/)
[![Vite](https://img.shields.io/badge/Vite-6.2-646CFF?logo=vite&logoColor=white)](https://vitejs.dev/)
[![Tailwind CSS v4](https://img.shields.io/badge/Tailwind_CSS-v4.0-38B2AC?logo=tailwind-css&logoColor=white)](https://tailwindcss.com/)
[![Gemini](https://img.shields.io/badge/Google_Gemini-2.5_/_3.5-orange?logo=google-gemini&logoColor=white)](https://ai.google.dev/)
[![Imagen 3](https://img.shields.io/badge/Google_Imagen-3.0-purple?logo=google&logoColor=white)](https://deepmind.google/technologies/imagen-3/)

**VisionMorph AI** is a next-generation, premium creative sandbox for image editing, style transfer, and text-to-image synthesis. Powered by Google's state-of-the-art **Gemini 2.5/3.5 Flash** models and the **Imagen 3** image generation engine, it allows creators to upload images or extract frames from videos to seamlessly morph them into new visual styles.

---

## ✨ Key Features

- 🌌 **Text-to-Image Generation**: Directly synthesize stunning 1:1 aspect ratio images using Google's **Imagen 3** model.
- 🎭 **Aesthetic Style Morphing**: Transform uploaded images into iconic styles (Cyberpunk, Pixar 3D, Studio Ghibli Anime, Oil Painting, and more) with fine-grained text control.
- 🎞️ **Video Frame Scrubber**: Upload MP4 videos, scrub in real-time, and capture the perfect frame to apply stylistic neural transformations.
- 🔄 **Intelligent Hybrid Pipeline**:
  - *Direct Translation*: Attempts high-fidelity inline image-to-image morphing using `gemini-2.5-flash-image`.
  - *Creative Fallback*: Automatically invokes `gemini-3.5-flash` to analyze the source frame, blends it with your transformation prompt, and generates a new masterpiece via `imagen-3.0-generate-002`.
- 📁 **Persistent Sandbox History**: Browse, preview, and instantly reload your previous creations. Your work is safely cached in your browser's local storage.
- 💫 **Premium Glassmorphic UI**: Enjoy a modern, responsive user experience complete with dynamic neon hover states, glowing background VFX, and smooth micro-animations.

---

## 🛠️ Architecture Flow

```mermaid
graph TD
    Client[Client UI / React 19] -->|Upload / Scrub Video| Canvas[Extract Frame to Canvas]
    Canvas -->|POST /api/transform| Server[Express Server / Node]
    Server -->|Method A: Inline Image| GeminiImage[gemini-2.5-flash-image]
    GeminiImage -->|Success| Client
    GeminiImage -->|No Image / Error| GeminiAnalyze[gemini-3.5-flash Analyze]
    GeminiAnalyze -->|Synthesize Prompt| Imagen3[imagen-3.0-generate-002]
    Imagen3 -->|Return Generated Image| Client
    Client -->|Local Storage| History[Interactive Sandbox History]
```

---

## 🚀 Tech Stack

### Frontend
* **Core**: [React 19](https://react.dev/) + [TypeScript](https://www.typescriptlang.org/)
* **Build System**: [Vite](https://vitejs.dev/)
* **Styling**: [Tailwind CSS v4](https://tailwindcss.com/)
* **Animations**: [Motion (Framer Motion)](https://motion.dev/)
* **Icons**: [Lucide React](https://lucide.dev/)

### Backend
* **Runtime**: [Node.js](https://nodejs.org/)
* **Server Framework**: [Express](https://expressjs.com/)
* **AI Engine**: Official [@google/genai](https://www.npmjs.com/package/@google/genai) SDK
* **Developer Tools**: `tsx` (TypeScript Execute), `esbuild`

---

## 💻 Getting Started

### Prerequisites
* [Node.js](https://nodejs.org/) (v18.0.0 or higher)
* A Google Gemini API Key

### Installation

1. **Clone the Repository:**
   ```bash
   git clone https://github.com/LuckyCoder07/VisonMorphAI.git
   cd VisionMorph-AI
   ```

2. **Install Dependencies:**
   ```bash
   npm install
   ```

3. **Configure Environment Variables:**
   Create a `.env` file in the root directory (you can copy `.env.example` as a starting point):
   ```bash
   cp .env.example .env
   ```
   Open the `.env` file and insert your Gemini API Key:
   ```env
   GEMINI_API_KEY=your_gemini_api_key_here
   ```

4. **Start the Development Server:**
   ```bash
   npm run dev
   ```
   Open your browser and navigate to `http://localhost:3000` to start editing.

### Production Build

To build the project for production deployment:
```bash
npm run build
```

To run the production build:
```bash
npm start
```

---

## 🎨 Creative Suggestions

VisionMorph AI comes loaded with built-in styling presets to jumpstart your creativity:
* **Cyberpunk Style**: Pink/teal neon, techwear, wet streets.
* **Pixar Style**: High-fidelity 3D animated character, soft lighting.
* **Anime Character**: Hand-drawn key art, Studio Ghibli-inspired watercolors.
* **Fantasy Art**: Glowing runes, mystical auras, epic cosmic skies.
* **Oil Painting**: Textured palette-knife strokes, heavy impasto style on canvas.
* **Studio Portrait**: High-contrast professional headshot, sharp focus details.

---

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.