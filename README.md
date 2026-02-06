# 🚀 Saga

A modern full-stack web application built with **Go**, **Next.js**, **TypeScript**, and **PostgreSQL**.

## 🛠️ Tech Stack

- **Frontend**: Next.js 14 + TypeScript
- **Backend**: Go + Gorilla Mux
- **Database**: PostgreSQL 15
- **Containerization**: Docker & Docker Compose

## 🚀 Quick Start

### Prerequisites
- [Docker Desktop](https://www.docker.com/products/docker-desktop/) **← これだけでOK！**

### Setup (3ステップで完成)
1. **Clone the repository**
   ```bash
   git clone https://github.com/Omj-8/Saga.git
   cd Saga
   ```

2. **Create environment file**
   ```bash
   copy .env.example .env
   ```

3. **Start everything**
   ```bash
   docker compose up --build
   ```

**🎉 これだけで全員同じ環境！**

### 🌐 Access Points
- **Frontend**: http://localhost:3000
- **Backend API**: http://localhost:8080/api
- **Health Check**: http://localhost:8080/health
- **Database**: localhost:5432

## 📁 Project Structure

```
Saga/
├── frontend/              # Next.js TypeScript app
│   ├── app/              # App Router pages
│   ├── components/       # React components
│   └── Dockerfile
├── backend/              # Go API server
│   ├── main.go          # Main server file
│   └── Dockerfile
├── docker-compose.yml    # Docker services
├── .env.example         # Environment template
└── README.md
```

## 🔧 Development

### Backend Development
```bash
cd backend
go mod tidy
go run main.go
```

### Frontend Development
```bash
cd frontend
npm install
npm run dev
```

### Database Access
```bash
# Connect to PostgreSQL
docker exec -it saga-db-1 psql -U postgres -d saga
```

## 🚦 API Endpoints

| Endpoint | Method | Description |
|----------|--------|-------------|
| `/health` | GET | Health check |
| `/api` | GET | API info |

## 🤝 Contributing

1. Fork the repository
2. Create your feature branch
3. Commit your changes
4. Push to the branch
5. Create a Pull Request

## 📊 Status

✅ Docker Compose setup  
✅ Go backend with CORS  
✅ Next.js frontend  
✅ PostgreSQL database  
✅ API connection test  

## 🎯 Next Steps

- [ ] Database models and migrations
- [ ] Authentication system
- [ ] CRUD API endpoints
- [ ] Frontend API integration
- [ ] Error handling and validation

---

## 🔧 For Developers (Optional)

<details>
<summary>ローカル開発環境（上級者向け）</summary>

### Additional Prerequisites
- [Go 1.22+](https://golang.org/dl/)
- [Node.js 18+](https://nodejs.org/)

### Manual Setup
```bash
# Backend (Terminal 1)
cd backend
go mod tidy
go run main.go

# Frontend (Terminal 2) 
cd frontend
npm install
npm run dev
```
</details>

Built with ❤️ for hackathons and beyond!