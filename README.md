# 🚀 AWS EC2 Three-Tier Containerized Application

A hands-on Cloud & DevOps project demonstrating how to build, containerize, integrate, and deploy a three-tier web application on AWS EC2 using Docker and Docker Compose.

---

## 📌 Project Overview

This project demonstrates a three-tier architecture consisting of:

1. **Frontend:** HTML, CSS, JavaScript, and Nginx.
2. **Backend:** Node.js and Express REST APIs.
3. **Database:** PostgreSQL for storing technical skills.

All three services are containerized and managed using Docker Compose, then deployed on an AWS EC2 instance with public accessibility.

## 🏗️ Architecture Diagram

```mermaid
flowchart TD
    A["🌐 User / Web Browser"]
    B["☁️ AWS EC2 Instance"]
    C["Frontend Container<br/>Nginx<br/>Port 80"]
    D["Backend Container<br/>Node.js + Express<br/>Port 81:80"]
    E["PostgreSQL Container<br/>Internal Port 5432"]
    F[("PostgreSQL Database<br/>Skills Table")]

    A -->|"HTTP :80"| B
    A -->|"API Requests :81"| B
    B --> C
    B --> D
    C -->|"REST API Calls"| D
    D -->|"Internal Docker Network"| E
    E --> F
```

## 🔄 Application Workflow

```mermaid
flowchart TD
    A["User Opens Application"]
    B["Frontend Loads from Nginx"]
    C["Frontend Requests Skills"]
    D["Backend Receives API Request"]
    E["Backend Executes SQL Query"]
    F[("PostgreSQL Database")]
    G["Database Returns Skills"]
    H["Backend Sends JSON Response"]
    I["Frontend Displays Skills"]

    A --> B --> C --> D --> E --> F
    F --> G --> H --> I
```

### How the Application Works

1. The user accesses the application using the EC2 public IP.
2. Nginx serves the frontend application on port 80.
3. JavaScript sends API requests to the Node.js backend on port 81.
4. The backend communicates with PostgreSQL through the internal Docker network.
5. PostgreSQL retrieves or stores the technical skills.
6. The backend returns JSON responses to the frontend.
7. The frontend dynamically displays the skills.

## 🛠️ Technologies Used

| Technology | Purpose |
|---|---|
| AWS EC2 | Cloud hosting and deployment |
| Amazon Linux 2023 | EC2 operating system |
| Docker | Application containerization |
| Docker Compose | Multi-container orchestration |
| Docker Buildx | Docker image building |
| HTML5 | Frontend structure |
| CSS3 | Frontend styling |
| JavaScript | Frontend functionality |
| Nginx | Frontend web server |
| Node.js | Backend runtime |
| Express.js | REST API development |
| PostgreSQL | Relational database |
| Linux | Server administration |
| Git & GitHub | Source code management |

## 📂 Project Structure

```text
aws-ec2-three-tier-app/
│
├── frontend/
│   ├── index.html
│   ├── style.css
│   ├── script.js
│   ├── nginx.conf
│   └── Dockerfile
│
├── backend/
│   ├── server.js
│   ├── package.json
│   └── Dockerfile
│
├── docker-compose.yml
├── .env
└── .gitignore
```

## 🐳 Docker Implementation

Created separate Dockerfiles for the frontend and backend.

### Frontend Dockerfile

- Uses Nginx Alpine as the base image.
- Copies frontend files into the Nginx web directory.
- Exposes port 80.

### Backend Dockerfile

- Uses Node.js Alpine as the base image.
- Installs application dependencies.
- Copies backend application code.
- Starts the Express application on port 80.

### Database Container

- Uses the official PostgreSQL 16 Alpine image.
- Initializes the database and skills table.
- Uses a Docker volume for persistent database storage.

## ⚙️ Docker Compose Configuration

Docker Compose manages all three application services.

| Service | Container | Port Mapping |
|---|---|---|
| Frontend | skills-frontend | 80:80 |
| Backend | skills-backend | 81:80 |
| Database | skills-database | Internal 5432 |

### Important Docker Compose Commands

**Build application images:**

```bash
docker compose build
```

**Build and start all services:**

```bash
docker compose up -d --build
```

**Check running containers:**

```bash
docker compose ps
```

**View container logs:**

```bash
docker compose logs -f
```

**Stop and remove containers:**

```bash
docker compose down
```

**Remove containers, images and database volumes:**

```bash
docker compose down --rmi all --volumes
```

> Note: The last command permanently deletes persistent PostgreSQL data.

## 🌐 Backend REST API Endpoints

Implemented REST APIs using Node.js and Express.

| HTTP Method | Endpoint | Description |
|---|---|---|
| GET | `/` | Backend welcome message |
| GET | `/api/skills` | Retrieve all technical skills |
| POST | `/api/skills` | Add a new technical skill |

### Example API Response

```json
[
  {
    "id": 1,
    "name": "AWS"
  },
  {
    "id": 2,
    "name": "Docker"
  },
  {
    "id": 3,
    "name": "Kubernetes"
  }
]
```

### Add a New Skill Using API

```bash
curl -X POST http://localhost:81/api/skills \
-H "Content-Type: application/json" \
-d '{"name":"Jenkins"}'
```

### Retrieve Skills

```bash
curl http://localhost:81/api/skills
```

## ☁️ AWS EC2 Deployment

Deployed the complete application on an AWS EC2 instance.

### Step 1: Launch EC2 Instance

- Selected Amazon Linux 2023.
- Configured EC2 networking and security groups.
- Enabled public IPv4 connectivity.

### Step 2: Install Docker

```bash
sudo dnf update -y

sudo dnf install docker git -y

sudo systemctl enable docker
sudo systemctl start docker
```

### Step 3: Install Docker Compose and Buildx

Installed Docker Compose v2 and Docker Buildx CLI plugins to support multi-container management and image building.

Verify installations:

```bash
docker --version
docker compose version
docker buildx version
```

### Step 4: Clone GitHub Repository

```bash
git clone https://github.com/jaisaikumar002-debug/aws-ec2-three-tier-app.git

cd aws-ec2-three-tier-app
```

### Step 5: Configure Environment Variables

```bash
nano .env
```

Configure database credentials securely.

### Step 6: Build and Deploy

```bash
docker compose up -d --build
```

### Step 7: Verify Deployment

```bash
docker ps

docker images

docker compose ps
```

## 🔐 AWS Security Group Configuration

| Type | Port | Access |
|---|---|---|
| SSH | 22 | Restricted to administrator IP |
| HTTP | 80 | Public access |
| Custom TCP | 81 | Public access for API demonstration |

PostgreSQL port 5432 is not exposed publicly. It is accessible internally through the Docker network.

For production, restrict direct backend access and use HTTPS with a reverse proxy.

## 🌍 Application Access

After successful deployment:

**Frontend Application**

```text
http://YOUR_EC2_PUBLIC_IP
```

**Backend Application**

```text
http://YOUR_EC2_PUBLIC_IP:81
```

**Skills REST API**

```text
http://YOUR_EC2_PUBLIC_IP:81/api/skills
```

## 📚 Key Learnings

- Designed and implemented a three-tier application architecture.
- Created separate Dockerfiles for frontend and backend services.
- Built and managed multiple Docker images.
- Configured Docker Compose for multi-container applications.
- Implemented container-to-container communication.
- Integrated Node.js REST APIs with PostgreSQL.
- Configured Docker networking and persistent volumes.
- Deployed containerized applications on AWS EC2.
- Configured security groups and public application access.
- Troubleshot Docker Engine, Docker Compose, and Buildx installation issues.

## 🚀 Future Enhancements

- Migrate PostgreSQL from Docker to AWS RDS.
- Implement HTTPS using an SSL/TLS certificate.
- Automate deployments using GitHub Actions.
- Push Docker images to Amazon ECR.
- Implement AWS IAM roles and Secrets Manager.
- Add monitoring using Prometheus and Grafana.

## 👨‍💻 Author

**Jai Sai Kumar Attada**

Cloud DevOps Engineer | AWS | Azure | Docker | Kubernetes | Terraform | CI/CD

- **GitHub:** https://github.com/jaisaikumar002-debug
- **Project Repository:** https://github.com/jaisaikumar002-debug/aws-ec2-three-tier-app
- **LinkedIn:** https://www.linkedin.com/in/attada-jaisaikumar

---

⭐ If you find this project useful, feel free to explore the repository and share your feedback.

**Built with hands-on learning and a passion for Cloud & DevOps engineering.** 🚀
