<div align="center">
  <img src="https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?q=80&w=2070&auto=format&fit=crop" alt="L'ESSENCE Luxury Dining Preview" width="100%" style="border-radius: 12px; margin-bottom: 20px;" />

  <h1 align="center">L'ESSENCE</h1>
  <p align="center">
    <strong>A Symphony of Senses — Luxury Fine Dining Web Experience</strong>
  </p>
  <p align="center">
    <img src="https://img.shields.io/badge/React-19.0-61DAFB?style=for-the-badge&logo=react&logoColor=black" alt="React" />
    <img src="https://img.shields.io/badge/Vite-6.0-646CFF?style=for-the-badge&logo=vite&logoColor=white" alt="Vite" />
    <img src="https://img.shields.io/badge/Tailwind_CSS-4.0-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white" alt="Tailwind CSS" />
    <img src="https://img.shields.io/badge/Framer_Motion-12.0-0055FF?style=for-the-badge&logo=framer&logoColor=white" alt="Framer Motion" />
    <img src="https://img.shields.io/badge/Vercel-Deployed-000000?style=for-the-badge&logo=vercel&logoColor=white" alt="Vercel" />
  </p>
</div>

<br />

## 🌟 Overview

**L'ESSENCE** is a premium, high-fidelity frontend application built for a Michelin-star tier fine dining restaurant. It is designed to convey absolute luxury, featuring an obsidian dark-mode aesthetic, delicate gold accents, glassmorphism UI elements, and cinematic micro-animations.

The project is built with **React**, **Vite**, and **Tailwind CSS v4**, utilizing **Framer Motion** for liquid-smooth page transitions and interactions.

---

## ✨ Key Features

- **Cinematic Aesthetics**: Obsidian dark backgrounds paired with sophisticated serif typography (`Noto Serif`) and elegant gold (`#f2ca50`) highlights.
- **Fluid Animations**: Custom preloader, fluid page transitions, and smooth scroll reveals powered by Framer Motion.
- **Glassmorphism Interface**: Semi-transparent, blur-backed navigation and UI panels for a modern, multi-layered feel.
- **Custom Cursor**: A bespoke, trailing gold cursor that replaces the default browser pointer to enhance immersion.
- **Vercel Ready**: Pre-configured with `vercel.json` for seamless client-side routing and instant deployments.

---

## 🏗️ Perfect Folder Structure

The application is engineered with a highly scalable, enterprise-grade directory structure:

```text
src/
├── components/
│   ├── layout/        # Navbar, Footer, Layout Wrapper
│   └── ui/            # Reusable UI (Buttons, Section, Preloader, CustomCursor)
├── pages/             # Route-level components (Home, Menu, Atelier, etc.)
├── hooks/             # Custom React hooks
├── context/           # Global state management
├── services/          # API services and external integrations
├── utils/             # Helper functions and logic
├── data/              # Static mock data and content
├── styles/            # Global stylesheets
├── animations/        # Animation variants and GSAP utilities
├── types/             # TypeScript interfaces and type definitions
├── App.tsx            # Main router and route definitions
└── main.tsx           # React entry point
```

---

## 🚀 Getting Started

### Prerequisites
Make sure you have [Node.js](https://nodejs.org/) installed on your machine.

### Installation

1. **Clone the repository:**
   ```bash
   git clone https://github.com/krisvasoya/restorant-frontend.git
   cd restorant-frontend
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Run the development server:**
   ```bash
   npm run dev
   ```

4. **Build for production:**
   ```bash
   npm run build
   ```

---

## 🌐 Deployment (Vercel)

This project is perfectly configured for Vercel deployment. 

1. Push your code to your GitHub repository.
2. Import the project in your [Vercel Dashboard](https://vercel.com/new).
3. Vercel will automatically detect **Vite** and configure the build settings.
4. Click **Deploy**.

*(The included `vercel.json` ensures that React Router paths resolve correctly without 404 errors).*

---

<div align="center">
  <p>Designed and built with precision and elegance. 🥂</p>
</div>
