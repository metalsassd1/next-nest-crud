# 📝 Task Manager — Next.js + NestJS CRUD

## โครงสร้างโปรเจกต์

```
next-nest-crud/
├── package.json            ← root script (npm run dev รันทั้งคู่)
│
├── backend/                ← NestJS API (port 3001)
│   └── src/
│       ├── main.ts         ← bootstrap, CORS, ValidationPipe
│       ├── app.module.ts
│       └── tasks/
│           ├── tasks.module.ts
│           ├── tasks.controller.ts  ← REST endpoints
│           ├── tasks.service.ts     ← business logic + in-memory DB
│           ├── task.entity.ts
│           └── dto/
│               ├── create-task.dto.ts   ← class-validator decorators
│               └── update-task.dto.ts
│
└── frontend/               ← Next.js 14 App Router (port 3000)
    └── src/
        ├── app/
        │   ├── layout.tsx
        │   └── page.tsx    ← main page (table + filters + stat cards)
        ├── components/
        │   └── TaskModal.tsx  ← Add / Edit modal
        ├── lib/
        │   └── api.ts        ← typed fetch wrapper
        └── types/
            └── task.ts       ← shared TypeScript types
```

## วิธีรัน

```bash
# 1. ติดตั้ง dependencies (ทุก folder)
npm install
cd backend  && npm install && cd ..
cd frontend && npm install && cd ..

# 2. รัน NestJS + Next.js พร้อมกัน
npm run dev
```

- **Frontend** → http://localhost:3000
- **API**      → http://localhost:3001/api/tasks

## REST API Endpoints

| Method | Path              | คำอธิบาย                                            |
|--------|-------------------|------------------------------------------------------|
| GET    | /api/tasks        | ดึงทั้งหมด (`?search=` `?status=` `?priority=`)     |
| GET    | /api/tasks/:id    | ดึงงานเดียว                                          |
| POST   | /api/tasks        | สร้างงานใหม่                                         |
| PUT    | /api/tasks/:id    | แก้ไขงาน                                             |
| DELETE | /api/tasks/:id    | ลบงาน                                                |

### Body (POST / PUT)
```json
{
  "title":       "พัฒนา Login API",
  "description": "สร้าง JWT auth",
  "priority":    "high",
  "status":      "todo"
}
```

## ทดสอบด้วย curl

```bash
# GET ทั้งหมด
curl http://localhost:3001/api/tasks

# GET filter
curl "http://localhost:3001/api/tasks?status=todo&priority=high"

# POST สร้าง
curl -X POST http://localhost:3001/api/tasks \
  -H "Content-Type: application/json" \
  -d '{"title":"งานทดสอบ","priority":"medium","status":"todo"}'

# PUT แก้ไข
curl -X PUT http://localhost:3001/api/tasks/1 \
  -H "Content-Type: application/json" \
  -d '{"status":"done"}'

# DELETE ลบ
curl -X DELETE http://localhost:3001/api/tasks/1
```

## Tech Stack

| ส่วน     | เทคโนโลยี                                      |
|----------|------------------------------------------------|
| Frontend | Next.js 14 (App Router), TypeScript, Client Components |
| Backend  | NestJS, TypeScript, class-validator            |
| Storage  | In-memory (ขยายต่อเป็น TypeORM + PostgreSQL ได้) |
