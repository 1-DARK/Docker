# React Docker App

A containerized React application built with Vite for fast development and easy deployment.

## Quick Start

### With Docker (Recommended)

```bash
# Build and run
docker build -t react-app .
docker run -p 5173:5173 -v $(pwd):/app -v /app/node_modules react-app
```

### Local Development

```bash
npm install
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

## Features

- React 19 with Vite
- Docker containerization
- Hot Module Replacement
- ESLint configuration
- Optimized Alpine Linux base image

## Available Scripts

- `npm run dev` - Development server
- `npm run build` - Production build
- `npm run preview` - Preview build
- `npm run lint` - Code linting

## Tech Stack

- React 19
- Vite
- Docker
- ESLint
- Node.js 22 (Alpine)

---

**Built with React, Vite, and Docker**
