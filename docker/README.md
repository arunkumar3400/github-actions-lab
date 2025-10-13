# 🐳 Docker Cheat Sheet with Real-World Examples

This guide provides practical Docker commands and examples that you can use in daily development and CI/CD pipelines.

---

## 🚀 1. Docker Basics

### Check Docker Version & Info

```bash
docker --version
docker info
```

🔹 *Use these to verify Docker installation and environment details.*

---

## 🧱 2. Working with Images

### List All Images

```bash
docker images
```

### Pull an Image

```bash
docker pull nginx:latest
```

🔹 *Pulls the latest Nginx image from Docker Hub.*

### Build an Image from a Dockerfile

```bash
docker build -t my-nginx-app .
```

🔹 *Builds a Docker image from the Dockerfile in the current directory and tags it as `my-nginx-app`.*

### Tag and Push an Image to Registry

```bash
docker tag my-nginx-app myrepo/my-nginx-app:v1
docker push myrepo/my-nginx-app:v1
```

🔹 *Tags and uploads the image to a Docker registry (e.g., Docker Hub, GCR, ECR).*

---

## 🧩 3. Working with Containers

### Run a Container

```bash
docker run -d -p 8080:80 --name my-nginx-container my-nginx-app
```

🔹 *Runs a container in detached mode, maps port 8080 (host) → 80 (container), and names it `my-nginx-container`.*

### List Running Containers

```bash
docker ps
```

### List All Containers (including stopped)

```bash
docker ps -a
```

### Stop / Start / Restart Containers

```bash
docker stop my-nginx-container
docker start my-nginx-container
docker restart my-nginx-container
```

### Remove Containers

```bash
docker rm my-nginx-container
```

### Remove All Stopped Containers

```bash
docker container prune
```

---

## 📂 4. Docker Volumes

### Create a Volume

```bash
docker volume create my_data
```

### Run Container with a Volume

```bash
docker run -d -v my_data:/usr/share/nginx/html nginx
```

🔹 *Stores website files persistently in `my_data` volume.*

### List Volumes

```bash
docker volume ls
```

### Inspect a Volume

```bash
docker volume inspect my_data
```

### Remove Unused Volumes

```bash
docker volume prune
```

---

## ⚙️ 5. Resource Management

### Check Container Resource Usage

```bash
docker stats
```

### Limit Memory & CPU for Container

```bash
docker run -d --memory="512m" --cpus="1.0" nginx
```

🔹 *Restricts container to 512 MB RAM and 1 CPU core.*

---

## 🧰 6. Logs & Debugging

### View Container Logs

```bash
docker logs my-nginx-container
```

### Follow Logs in Real-Time

```bash
docker logs -f my-nginx-container
```

### Execute Commands in a Running Container

```bash
docker exec -it my-nginx-container /bin/bash
```

### Inspect Container Details

```bash
docker inspect my-nginx-container
```

### Get Container IP

```bash
docker inspect -f '{{range.NetworkSettings.Networks}}{{.IPAddress}}{{end}}' my-nginx-container
```

### Copy Files Between Host and Container

**Copy file from container to host**

```bash
docker cp my-nginx-container:/usr/share/nginx/html/index.html ./index.html
```

**Copy file from host to container**

```bash
docker cp ./index.html my-nginx-container:/usr/share/nginx/html/index.html
```

---

## 🌍 7. Docker Networks

### List Networks

```bash
docker network ls
```

### Create a Network

```bash
docker network create my_network
```

### Connect Containers to a Network

```bash
docker run -d --name web --network my_network nginx
docker run -d --name app --network my_network busybox
```

### Inspect a Network

```bash
docker network inspect my_network
```

### Remove Unused Networks

```bash
docker network prune
```

---

## 🏗️ 8. Docker Compose

### Start All Services

```bash
docker-compose up -d
```

### Stop All Services

```bash
docker-compose down
```

### View Logs

```bash
docker-compose logs -f
```

---

## 🧹 9. Cleanup Commands

```bash
# Remove all stopped containers
docker container prune

# Remove all unused images
docker image prune -a

# Remove all unused volumes
docker volume prune

# Remove all unused networks
docker network prune

# Remove everything not used and check reclaimed disk space
docker system prune -a
docker system df
```

---

## 🧩 10. Real-World Example: Custom Nginx with HTML

**Dockerfile**

```Dockerfile
FROM nginx:latest
COPY index.html /usr/share/nginx/html/
```

**index.html**

```html
<h1>Hello from My Custom Nginx Container!</h1>
```

**Build & Run**

```bash
docker build -t my-nginx-app .
docker run -d -p 8080:80 --name my-nginx-container my-nginx-app
```

🔹 Now visit: [http://localhost:8080](http://localhost:8080)

---

## 🚑 11. Troubleshooting Common Docker Errors

| Error                               | Cause                                                | Fix                                               |
| ----------------------------------- | ---------------------------------------------------- | ------------------------------------------------- |
| **Port already in use**             | Another service or container is using the same port. | Use a different host port, e.g., `-p 8081:80`.    |
| **Permission denied**               | User doesn’t have rights to access file or socket.   | Run with `sudo` or fix file ownership.            |
| **Image not found**                 | Typo in image name or tag.                           | Verify with `docker images` or re-pull the image. |
| **No space left on device**         | Docker cache or old images consuming space.          | Run `docker system prune -a`.                     |
| **Cannot connect to Docker daemon** | Docker service not running.                          | Start Docker: `sudo systemctl start docker`.      |
| **Container exits immediately**     | Main process inside container finished.              | Use `docker logs` to check the error.             |
| **Network not found**               | Custom network missing or removed.                   | Recreate it: `docker network create my_network`.  |

---

## 🧭 12. Useful References

* [Docker Docs](https://docs.docker.com/)
* [Dockerfile Best Practices](https://docs.docker.com/develop/develop-images/dockerfile_best-practices/)
* [Docker Compose Reference](https://docs.docker.com/compose/)

---

✅ **Tip:** Regularly clean up unused Docker artifacts, monitor container resources, and use versioned tags for stable deployments.
