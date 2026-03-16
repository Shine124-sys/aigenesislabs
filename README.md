# AI Genesis Labs Website

Welcome to the **AI Genesis Labs** codebase. This is a high-tech, futuristic web application built to showcase advanced technologies including Robotics, AI Systems, Bio-AI Engineering, and Advanced Materials/Nanotechnology.

## 🚀 Tech Stack

This project is built with:
*   [Next.js 14+](https://nextjs.org/) (App Router)
*   [React](https://react.dev/)
*   [Tailwind CSS v4](https://tailwindcss.com/)
*   JavaScript

## 🌌 Core Sections & Features

The site is designed with a deep blue, glassmorphism aesthetic inspired by cutting-edge laboratory environments. 

### Innovation Areas
*   **/domains**: Detailed breakdowns of our four core research pillars (Robotics, AI, Bio-AI, Nanotech).
*   **/programs**: Information on Startup Incubation, Research Fellowships, and Open Innovation Challenges.
*   **/kits**: Technical specifications and datasheets for our proprietary Development Kits (AI Robotics, Smart Drone, Edge AI, Bio-AI Learning).
*   **/facilities**: A virtual tour of the AI Genesis Labs compound (Nanomaterials Clean Room, Supercluster, Drone Arena, etc.).

### Research & Data Hub
*   **/experiments**: Live telemetry dashboard showcasing active hardware trials and wet lab data.
*   **/datasets**: Repository containing open-source and restricted datasets (Swarm Telemetry, Genomic data).
*   **/models**: Showcase of our internal, massive-parameter AI models and global open-weights models.
*   **/analysis**: Analytical insights, market predictions, and technical trend reports.
*   **/ideas**: An open ledger of moonshot concepts and active rapid-prototyping projects.
*   **/resources**: Our central documentation hub, featuring video tutorials, academic papers, and API guides.

## 🛠️ Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `src/app/page.js`. The page auto-updates as you edit the file.

## 🎨 Styling

The high-tech styling is controlled globally.
*   `src/app/globals.css`: Contains CSS variables for the color palette (`--color-primary`, `--color-accent`, etc.), custom animations (`glow`, `float`), and the `.glass-panel` utility class used across all components.
*   `src/components/Navbar.jsx`: Features a responsive, horizontally-scrollable navigation bar designed to accommodate a high volume of links without breaking the layout.

## 📁 Project Structure
*   `/src/app`: Contains all Next.js page routes (`/domains`, `/experiments`, etc.).
*   `/src/components`: Contains reusable UI components like the Navbar, Footer, and homepage sections.
*   `/public`: Contains static assets like images and icons (e.g., `hero-lab.jpeg`).
