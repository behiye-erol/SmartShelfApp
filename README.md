# SmartShelfApp

Akıllı depo yönetim sistemi projesi.

Frontend: React + TypeScript + Vite  
Backend: .NET 9 Web API  
Database: SQL Server  

Bu proje depolardaki rafların yönetimini, doluluk oranlarının takibini ve raf bilgilerinin merkezi bir sistem üzerinden yönetilmesini sağlar.

---

# Proje Mimarisi

```
SmartShelfProject
│
├── SmartShelf.API/        # .NET 9 Backend API
│   ├── Controllers/       # API controller sınıfları
│   ├── Managers/          # İş mantığı (business logic)
│   ├── Repositories/      # Veritabanı erişim katmanı
│   ├── Entities/          # Veri modelleri
│   ├── Program.cs         # Uygulama başlangıç noktası
│   └── appsettings.json   # Database bağlantı ayarları
│
├── smartshelf-app/        # React Frontend
│   ├── src/
│   │   ├── components/    # React componentleri
│   │   ├── pages/         # Sayfa componentleri
│   │   ├── api/           # API servisleri
│   │   └── types/         # TypeScript tipleri
│   │
│   ├── package.json
│   └── vite.config.ts
```

---

# Backend Özellikleri

- .NET 9 ile REST API geliştirilmiştir
- SQL Server ile veritabanı entegrasyonu
- Repository pattern kullanılmıştır
- Swagger UI ile API test edilebilir
- CORS ayarı ile React frontend bağlantısı sağlanır

---

# Frontend Özellikleri

- React + TypeScript
- Vite build sistemi
- Axios ile API bağlantıları
- Component tabanlı mimari
- Dashboard ekranı
- Raf listeleme ve filtreleme

---

# Örnek API Endpoint

```http
GET https://localhost:5001/api/shelf
```

Örnek response:

```json
[
  {
    "id": 1,
    "shelfCode": "S01",
    "shelfName": "Shelf A",
    "zoneType": "Zone 1",
    "capacity": 100
  }
]
```

---

# Kurulum

### Backend

```bash
cd SmartShelf.API
dotnet restore
dotnet run
```

Swagger:

```
https://localhost:5001/swagger
```

---

### Frontend

```bash
cd smartshelf-app
npm install
npm run dev
```

Frontend:

```
http://localhost:5173
```

---

# Kullanılan Teknolojiler

Frontend
- React
- TypeScript
- Vite
- Axios

Backend
- .NET 9 Web API
- Entity Framework
- SQL Server

---

# Geliştirici

Smart Shelf Warehouse Management System Project