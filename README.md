# React Docker App

A containerized React application built with Vite, providing fast development experience with hot module replacement and optimized production builds.

## 🚀 Features

- **React 19** - Latest React with modern features
- **Vite** - Lightning-fast build tool with HMR
- **Docker** - Containerized for consistent development and deployment
- **ESLint** - Code linting with React-specific rules
- **Hot Module Replacement** - Instant updates during development

## 📋 Prerequisites

Before running this project, make sure you have:

- [Docker](https://www.docker.com/get-started) installed on your machine
- [Docker Compose](https://docs.docker.com/compose/install/) (optional, for easier management)

## 🛠️ Getting Started

### Option 1: Using Docker (Recommended)

1. **Clone the repository**
   ```bash
   git clone <your-repo-url>
   cd ReactDoc
   ```

2. **Build the Docker image**
   ```bash
   docker build -t react-docker-app .
   ```

3. **Run the container**
   ```bash
   docker run -p 5173:5173 -v $(pwd):/app -v /app/node_modules react-docker-app
   ```

4. **Open your browser**
   Navigate to [http://localhost:5173](http://localhost:5173)

### Option 2: Local Development

If you prefer to run without Docker:

1. **Install dependencies**
   ```bash
   npm install
   ```

2. **Start development server**
   ```bash
   npm run dev
   ```

3. **Open your browser**
   Navigate to [http://localhost:5173](http://localhost:5173)

## 🐳 Docker Configuration

The project includes a optimized Dockerfile:

- **Base Image**: `node:22-alpine3.18` (lightweight Alpine Linux)
- **Working Directory**: `/app`
- **Exposed Port**: `5173`
- **Development Mode**: Runs with `npm run dev`

### Docker Commands

```bash
# Build the image
docker build -t react-docker-app .

# Run with volume mounting for development
docker run -p 5173:5173 -v $(pwd):/app -v /app/node_modules react-docker-app

# Run in detached mode
docker run -d -p 5173:5173 --name react-app react-docker-app

# Stop the container
docker stop react-app

# Remove the container
docker rm react-app
```

## 📦 Available Scripts

- `npm run dev` - Start development server with HMR
- `npm run build` - Build for production
- `npm run preview` - Preview production build locally
- `npm run lint` - Run ESLint for code quality

## 🏗️ Project Structure

```
ReactDoc/
├── public/
│   └── vite.svg
├── src/
│   ├── assets/
│   │   └── react.svg
│   ├── App.css
│   ├── App.jsx
│   ├── index.css
│   └── main.jsx
├── Dockerfile
├── eslint.config.js
├── index.html
├── package.json
├── vite.config.js
└── README.md
```

## ⚙️ Configuration

### Vite Configuration

The `vite.config.js` is configured for Docker compatibility:

```javascript
export default defineConfig({
  server: {
    host: "0.0.0.0", // Allows external connections
    port: 5173,
  },
  plugins: [react()],
});
```

### ESLint

The project includes ESLint configuration with:
- React-specific rules
- React Hooks rules
- React Refresh rules

## 🔧 Development Tips

1. **Volume Mounting**: Use volume mounting during development to see changes in real-time
2. **Port Mapping**: Ensure port 5173 is available on your host machine
3. **Node Modules**: The container uses a separate volume for `node_modules` for better performance

## 📱 Production Deployment

For production deployment, you might want to create a multi-stage Dockerfile:

1. Build the application
2. Serve with a lightweight web server like Nginx

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Run linting: `npm run lint`
5. Submit a pull request

## 📝 License

This project is open source and available under the [MIT License](LICENSE).

## 🆘 Troubleshooting

### Common Issues

1. **Port already in use**
   ```bash
   # Kill process using port 5173
   lsof -ti:5173 | xargs kill -9
   ```

2. **Docker build fails**
   ```bash
   # Clean Docker cache
   docker system prune -a
   ```

3. **Changes not reflecting**
   - Ensure volume mounting is correct
   - Check if files are in `.dockerignore`

---

**Built with ❤️ using React, Vite, and Docker**
