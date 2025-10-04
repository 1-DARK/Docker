# react-container-app

A containerized React application built with Vite, providing fast development experience with hot module replacement and optimized production builds.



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

## 📝 License

This project is open source and available under the [MIT License](LICENSE).

---
