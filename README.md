# SmartShelfApp
SmartShelfApp


Akıllı depo yönetim sistemi projesi.
Frontend React, Backend .NET 9 ve SQL Server kullanılarak geliştirilmiştir.

Proje Yapısı


SmartShelf.API/
├─ Controllers/       # Backend controller sınıfları
├─ Managers/          # İş mantığı (business logic) sınıfları
├─ Repositories/      # Database erişim sınıfları
├─ Program.cs         # Uygulama başlangıç dosyası
├─ appsettings.json   # Database bağlantı ayarları

Backend

- .NET 9 ile REST API yazıldı
- SQL Server database ile entegre
- Swagger UI ile API test edilebilir
- CORS ayarı ile React frontend ile iletişim sağlanıyor


Frontend/
├─ src/               # React componentleri ve sayfalar
├─ package.json       # React proje bağımlılıkları ve scriptlerÖrnek endpoint:

```http

GET https://localhost:5001/api/shelf

\[

&nbsp; {

&nbsp;   "id": 1,

&nbsp;   "shelfCode": "S01",

&nbsp;   "shelfName": "Shelf A",

&nbsp;   "zoneType": "Zone 1",

&nbsp;   "capacity": 100

&nbsp; }

]
