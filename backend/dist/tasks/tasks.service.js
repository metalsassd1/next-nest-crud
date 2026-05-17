"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.TasksService = void 0;
const common_1 = require("@nestjs/common");
let TasksService = class TasksService {
    constructor() {
        this.tasks = [
            { id: 1, title: 'ออกแบบ UI หน้าหลัก', description: 'ทำ wireframe และ mockup', priority: 'high', status: 'done', createdAt: '2025-05-01T08:00:00Z' },
            { id: 2, title: 'พัฒนา REST API', description: 'สร้าง endpoint CRUD', priority: 'high', status: 'in_progress', createdAt: '2025-05-02T09:00:00Z' },
            { id: 3, title: 'เขียน Unit Test', description: 'ครอบคลุม service layer', priority: 'medium', status: 'todo', createdAt: '2025-05-03T10:00:00Z' },
            { id: 4, title: 'Deploy to Production', description: 'ตั้งค่า CI/CD pipeline', priority: 'medium', status: 'todo', createdAt: '2025-05-04T11:00:00Z' },
            { id: 5, title: 'เขียน API Documentation', description: 'ทำ Swagger docs', priority: 'low', status: 'todo', createdAt: '2025-05-05T12:00:00Z' },
        ];
        this.nextId = 6;
    }
    findAll(status, priority, search) {
        let result = [...this.tasks];
        if (status)
            result = result.filter(t => t.status === status);
        if (priority)
            result = result.filter(t => t.priority === priority);
        if (search)
            result = result.filter(t => t.title.toLowerCase().includes(search.toLowerCase()) || t.description?.toLowerCase().includes(search.toLowerCase()));
        return result.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
    }
    findOne(id) {
        const task = this.tasks.find(t => t.id === id);
        if (!task)
            throw new common_1.NotFoundException(`ไม่พบงาน id ${id}`);
        return task;
    }
    create(dto) {
        const task = {
            id: this.nextId++,
            title: dto.title,
            description: dto.description ?? '',
            priority: dto.priority,
            status: dto.status ?? 'todo',
            createdAt: new Date().toISOString(),
        };
        this.tasks.push(task);
        return task;
    }
    update(id, dto) {
        const idx = this.tasks.findIndex(t => t.id === id);
        if (idx === -1)
            throw new common_1.NotFoundException(`ไม่พบงาน id ${id}`);
        this.tasks[idx] = { ...this.tasks[idx], ...dto };
        return this.tasks[idx];
    }
    remove(id) {
        const idx = this.tasks.findIndex(t => t.id === id);
        if (idx === -1)
            throw new common_1.NotFoundException(`ไม่พบงาน id ${id}`);
        this.tasks.splice(idx, 1);
        return { message: 'ลบสำเร็จ' };
    }
};
exports.TasksService = TasksService;
exports.TasksService = TasksService = __decorate([
    (0, common_1.Injectable)()
], TasksService);
//# sourceMappingURL=tasks.service.js.map