# LynVerse - The Open Dream Machine

Welcome to LynVerse, a Next.js-based web application that serves as the official hub for Lyn, the world’s first open-source foundational video model and agential ecosystem. This project showcases the capabilities of Lyn through a modern, vibrant, and interactive user interface.

## Project Overview

This application is built with a modern tech stack to deliver a fast, scalable, and visually rich user experience. It features a fully responsive design, with multiple sections that detail Lyn's vision, services, pricing, and more.

### Key Features:
- **Modern & Vibrant UI:** Aesthetically pleasing design with a bright, energetic color palette.
- **3D & Immersive Effects:** Complex textures, lighting, and depth create a hyper-realistic and engaging experience.
- **Component-Based Architecture:** Built with reusable React components for maintainability and scalability.
- **Responsive Design:** Fully optimized for a seamless experience across desktops, tablets, and mobile devices.

## Tech Stack

This project is built with the following tools and frameworks:

- **Framework:** [Next.js](https://nextjs.org/) (v15) with App Router
- **Language:** [TypeScript](https://www.typescriptlang.org/)
- **Styling:** [Tailwind CSS](https://tailwindcss.com/) for utility-first styling.
- **UI Components:** [ShadCN UI](https://ui.shadcn.com/) for a set of high-quality, accessible components.
- **Icons:** [Lucide React](https://lucide.dev/guide/packages/lucide-react) for a clean and consistent icon set.

## Project Structure

The project is organized into the following directories:

```
.
├── src/
│   ├── app/
│   │   ├── globals.css     # Global CSS styles and Tailwind directives
│   │   ├── layout.tsx      # Root layout for the application
│   │   └── page.tsx        # Main entry point for the homepage
│   │
│   ├── components/
│   │   ├── layout/         # Header and Footer components
│   │   ├── sections/       # Components for each section of the homepage (Hero, About, etc.)
│   │   └── ui/             # Reusable UI components from ShadCN
│   │
│   ├── hooks/              # Custom React hooks
│   └── lib/                # Utility functions
│
├── public/                 # Static assets (images, fonts, etc.)
├── package.json            # Project dependencies and scripts
└── tailwind.config.ts      # Tailwind CSS configuration
```

## Getting Started

To get the project up and running on your local machine, follow these steps:

### 1. Clone the Repository

First, clone the project repository to your local machine:

```bash
git clone <repository-url>
cd <project-directory>
```

### 2. Install Dependencies

Next, install the required dependencies using your preferred package manager:

```bash
npm install
# or
yarn install
# or
pnpm install
```

### 3. Run the Development Server

Once the dependencies are installed, you can start the local development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
```

This will start the application in development mode with hot-reloading enabled. Open your browser and navigate to `http://localhost:9002` to see the application in action.

## Available Scripts

- **`npm run dev`**: Starts the development server.
- **`npm run build`**: Builds the application for production.
- **`npm run start`**: Starts the production server.
- **`npm run lint`**: Lints the codebase for errors and style issues.

---

Thank you for exploring LynVerse! We are excited to have you on this journey to build the future of digital creation.
