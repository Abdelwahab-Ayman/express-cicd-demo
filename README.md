# Express App - CI/CD Deployment Pipeline

A simple Node.js/Express application demonstrating a complete CI/CD pipeline using GitHub Actions, Docker Hub, and Watchtower for automatic deployments.

## 🚀 Features

- **Automated CI/CD**: GitHub Actions builds and pushes Docker images on every push to `main`
- **Automatic Deployment**: Watchtower monitors and updates running containers automatically
- **Production-Ready**: Multi-stage Docker build with security best practices
- **Zero-Downtime Updates**: Watchtower handles container updates seamlessly

## 📋 Prerequisites

- Docker and Docker Compose installed
- GitHub account
- Docker Hub account
- Git installed

## 🔧 Setup Instructions

### 1. Clone and Configure Repository

```bash
# If you haven't already, initialize git repository
git init
git add .
git commit -m "Initial commit"

# Create a new repository on GitHub and push
git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO.git
git branch -M main
git push -u origin main
```

### 2. Docker Hub Setup

1. Create a Docker Hub account at https://hub.docker.com
2. Create an access token:
   - Go to Account Settings → Security → New Access Token
   - Give it a name (e.g., "github-actions")
   - Copy the token (you won't see it again!)

### 3. GitHub Secrets Configuration

Add the following secrets to your GitHub repository:

1. Go to your repository on GitHub
2. Navigate to Settings → Secrets and variables → Actions
3. Click "New repository secret" and add:
   - Name: `DOCKERHUB_USERNAME`, Value: your Docker Hub username
   - Name: `DOCKERHUB_TOKEN`, Value: your Docker Hub access token

### 4. Local Environment Setup

Create a `.env` file in the project root:

```bash
cp .env.example .env
```

Edit `.env` and replace `yourusername` with your Docker Hub username:

```
DOCKERHUB_USERNAME=your-dockerhub-username
```

## 🏃 Running Locally

### Option 1: Run with Docker Compose (Recommended)

```bash
# Start both the Express app and Watchtower
docker-compose up -d

# View logs
docker-compose logs -f

# Stop services
docker-compose down
```

### Option 2: Run Docker Image Directly

```bash
# Pull the image from Docker Hub
docker pull YOUR_DOCKERHUB_USERNAME/express-app:latest

# Run the container
docker run -d -p 8080:8080 --name express-app YOUR_DOCKERHUB_USERNAME/express-app:latest

# View logs
docker logs -f express-app

# Stop and remove
docker stop express-app
docker rm express-app
```

### Option 3: Run with Node.js (Development)

```bash
# Install dependencies
npm install

# Start the application
npm start
```

Access the application at: **http://localhost:8080**

## 🔄 Testing the CI/CD Pipeline

Follow these steps to verify the complete pipeline works:

### 1. Make a Code Change

Edit `index.js` and change the message:

```javascript
app.get('/', (req, res) => {
  res.send('<h1>Hello from CI/CD Pipeline v2!</h1>')
})
```

### 2. Commit and Push

```bash
git add index.js
git commit -m "Update welcome message"
git push origin main
```

### 3. Monitor GitHub Actions

1. Go to your repository on GitHub
2. Click on the "Actions" tab
3. Watch the workflow run (typically takes 2-5 minutes)
4. Verify it completes successfully

### 4. Verify Docker Hub

1. Go to https://hub.docker.com
2. Navigate to your repository
3. Confirm the new image was pushed (check the timestamp)

### 5. Wait for Watchtower Update

- Watchtower polls every 30 seconds
- Total wait time: GitHub Actions build time + 30 seconds
- Watch the logs: `docker-compose logs -f watchtower`

### 6. Verify the Update

Refresh your browser at http://localhost:8080 - you should see the new message!

## 📊 Monitoring

### View Application Logs

```bash
docker-compose logs -f express-app
```

### View Watchtower Logs

```bash
docker-compose logs -f watchtower
```

### Check Container Status

```bash
docker-compose ps
```

## 🛠️ Configuration

### Watchtower Settings

Edit `docker-compose.yaml` to adjust Watchtower behavior:

- `WATCHTOWER_POLL_INTERVAL`: How often to check for updates (in seconds)
- `WATCHTOWER_CLEANUP`: Remove old images after update
- `WATCHTOWER_INCLUDE_RESTARTING`: Update containers even if restarting

### GitHub Actions Workflow

The workflow file is located at `.github/workflows/deploy.yml`

Key features:
- Triggers on push to `main` branch
- Uses latest action versions (checkout@v4, login-action@v3, build-push-action@v6)
- Builds and pushes to Docker Hub automatically

## 🔒 Security Best Practices

This project implements several security best practices:

- ✅ Multi-stage Docker build for smaller image size
- ✅ Alpine Linux base image for minimal attack surface
- ✅ Non-root user in container
- ✅ Production-only dependencies
- ✅ Secrets stored in GitHub Secrets (never in code)
- ✅ Docker Hub access token (not password)

## 📝 Project Structure

```
.
├── .github/
│   └── workflows/
│       └── deploy.yml          # GitHub Actions workflow
├── index.js                     # Express application
├── package.json                 # Node.js dependencies
├── Dockerfile                   # Multi-stage Docker build
├── .dockerignore               # Docker build exclusions
├── docker-compose.yaml         # Docker Compose configuration
├── .env.example                # Environment variables template
└── README.md                   # This file
```

## 🐛 Troubleshooting

### GitHub Actions fails to push to Docker Hub

- Verify `DOCKERHUB_USERNAME` and `DOCKERHUB_TOKEN` secrets are set correctly
- Ensure the Docker Hub access token has write permissions
- Check the Actions logs for specific error messages

### Watchtower doesn't update the container

- Check Watchtower logs: `docker-compose logs watchtower`
- Verify the image name matches in docker-compose.yaml and GitHub Actions
- Ensure the container has the label `com.centurylinklabs.watchtower.enable=true`
- Wait for the full poll interval (30 seconds by default)

### Can't access the application

- Verify the container is running: `docker-compose ps`
- Check application logs: `docker-compose logs express-app`
- Ensure port 8080 is not in use by another application
- Try accessing http://localhost:8080 or http://127.0.0.1:8080

### M1/M2 Mac Architecture Issues

If you're using an M1/M2 Mac and the image built by GitHub Actions doesn't work:

Update `.github/workflows/deploy.yml` to build multi-platform images:

```yaml
- name: Build and push Docker image
  uses: docker/build-push-action@v6
  with:
    context: .
    push: true
    platforms: linux/amd64,linux/arm64
    tags: ${{ secrets.DOCKERHUB_USERNAME }}/express-app:latest
```

## 📚 Additional Resources

- [GitHub Actions Documentation](https://docs.github.com/en/actions)
- [Docker Hub Documentation](https://docs.docker.com/docker-hub/)
- [Watchtower Documentation](https://containrrr.dev/watchtower/)
- [Express.js Documentation](https://expressjs.com/)

## 📄 License

MIT
# express-cicd-demo
