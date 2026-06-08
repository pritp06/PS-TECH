# PS-Tech

Modern SaaS-inspired digital product engineering landing page. Built with precision, performance, and cinematic motion.

## 🚀 Overview
PS-Tech is a high-end digital agency landing page designed to showcase engineering excellence. It features a sophisticated motion system, interactive case studies, and a premium dark-mode aesthetic inspired by industry leaders like Linear and Vercel.

## ✨ Features
- **Cinematic Motion System**: Unified easing curves and spring physics for smooth interactions.
- **Interactive Project Showcase**: Immersive case-study viewer with shared layout transitions.
- **Service Intelligence**: Expandable service cards providing deep-dives into workflows and tech stacks.
- **Premium Contact Experience**: High-conversion form with Web3Forms integration and cinematic success states.
- **Performance Optimized**: Viewport-triggered animations, dynamic imports, and GPU-accelerated transforms.
- **Modern Tech Stack**: Fully typed with TypeScript and styled with Tailwind CSS.

## 🛠 Tech Stack
- **Framework**: [Next.js (App Router)](https://nextjs.org/)
- **Library**: [React](https://reactjs.org/)
- **Styling**: [Tailwind CSS](https://tailwindcss.com/)
- **Animation**: [Framer Motion](https://www.framer.com/motion/)
- **Icons**: [Lucide React](https://lucide.dev/)
- **Email**: [Web3Forms](https://web3forms.com/)
- **Type Safety**: [TypeScript](https://www.typescriptlang.org/)

## 📦 Project Structure
```text
/app                # Next.js App Router (pages and layouts)
/components         # Reusable React components
  /sections         # Core page sections (Hero, Services, Projects, etc.)
  /ui               # Atomic UI components (Reveal, Navbar, etc.)
/public             # Static assets (images, icons, manifest)
/lib                # Utility functions and shared motion constants
/styles             # Global CSS and Tailwind configurations
```

## 💻 Getting Started

### Prerequisites
- Node.js 18.x or higher
- npm or yarn

### Installation
1. Clone the repository:
   ```bash
   git clone <repository-url>
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Set up environment variables:
   Create a `.env.local` file in the root directory:
   ```env
   NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY=6e7dce59-7354-485e-b232-a553ee8528f6
   ```

### Running Locally

To run the project, ensure you have Node.js and npm installed on your system.

#### macOS & Linux
1. Open your terminal.
2. Navigate to the project directory:
   ```bash
   cd path/to/ps-tech-landing
   ```
3. Start the development server:
   ```bash
   npm run dev
   ```
4. Open [http://localhost:3000](http://localhost:3000) in your browser.

#### Windows
1. Open Command Prompt or PowerShell.
2. Navigate to the project directory:
   ```cmd
   cd path\to\ps-tech-landing
   ```
3. Start the development server:
   ```cmd
   npm run dev
   ```
4. Open [http://localhost:3000](http://localhost:3000) in your browser.
## 🔨 Build & Production
To create a production build:
```bash
npm run build
```
To preview the production build locally:
```bash
npm run start
```

## 🌐 Deployment

### Vercel (Recommended)
1. Push your code to a GitHub/GitLab/Bitbucket repository.
2. Import the project into [Vercel](https://vercel.com/).
3. Add the `NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY` to the Environment Variables section.
4. Deploy.

## ⚡ Performance Optimizations
- **Dynamic Imports**: Heavy visual components and reveal wrappers are loaded only on the client-side to improve initial server response times.
- **GPU Acceleration**: Transitions focus on `transform` and `opacity` to ensure 60fps animations.
- **Viewport Triggering**: Animations only execute when elements enter the user's viewport, saving CPU cycles.
- **Asset Optimization**: Uses Next.js `Image` component for automatic format conversion and lazy loading.

## 📧 Contact
For inquiries or support, please reach out to:
**Prit Patel** - [pritpatel9416@gmail.com](mailto:pritpatel9416@gmail.com)

---
Built with ❤️ by PS-Tech

# PS-TECH
