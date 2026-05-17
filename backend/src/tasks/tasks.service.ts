import { Injectable, NotFoundException } from '@nestjs/common';
import { Task } from './task.entity';
import { CreateTaskDto } from './dto/create-task.dto';
import { UpdateTaskDto } from './dto/update-task.dto';

@Injectable()
export class TasksService {
  private tasks: Task[] = [
    { id: 1, title: 'ออกแบบ UI หน้าหลัก',     description: 'ทำ wireframe และ mockup', priority: 'high',   status: 'done',        createdAt: '2025-05-01T08:00:00Z' },
    { id: 2, title: 'พัฒนา REST API',           description: 'สร้าง endpoint CRUD',     priority: 'high',   status: 'in_progress', createdAt: '2025-05-02T09:00:00Z' },
    { id: 3, title: 'เขียน Unit Test',           description: 'ครอบคลุม service layer',  priority: 'medium', status: 'todo',        createdAt: '2025-05-03T10:00:00Z' },
    { id: 4, title: 'Deploy to Production',      description: 'ตั้งค่า CI/CD pipeline',  priority: 'medium', status: 'todo',        createdAt: '2025-05-04T11:00:00Z' },
    { id: 5, title: 'เขียน API Documentation',  description: 'ทำ Swagger docs',          priority: 'low',    status: 'todo',        createdAt: '2025-05-05T12:00:00Z' },
  ];
  private nextId = 6;

  findAll(status?: string, priority?: string, search?: string): Task[] {
    let result = [...this.tasks];
    if (status)   result = result.filter(t => t.status === status);
    if (priority) result = result.filter(t => t.priority === priority);
    if (search)   result = result.filter(t => t.title.toLowerCase().includes(search.toLowerCase()) || t.description?.toLowerCase().includes(search.toLowerCase()));
    return result.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
  }

  findOne(id: number): Task {
    const task = this.tasks.find(t => t.id === id);
    if (!task) throw new NotFoundException(`ไม่พบงาน id ${id}`);
    return task;
  }

  create(dto: CreateTaskDto): Task {
    const task: Task = {
      id:          this.nextId++,
      title:       dto.title,
      description: dto.description ?? '',
      priority:    dto.priority,
      status:      dto.status ?? 'todo',
      createdAt:   new Date().toISOString(),
    };
    this.tasks.push(task);
    return task;
  }

  update(id: number, dto: UpdateTaskDto): Task {
    const idx = this.tasks.findIndex(t => t.id === id);
    if (idx === -1) throw new NotFoundException(`ไม่พบงาน id ${id}`);
    this.tasks[idx] = { ...this.tasks[idx], ...dto };
    return this.tasks[idx];
  }

  remove(id: number): { message: string } {
    const idx = this.tasks.findIndex(t => t.id === id);
    if (idx === -1) throw new NotFoundException(`ไม่พบงาน id ${id}`);
    this.tasks.splice(idx, 1);
    return { message: 'ลบสำเร็จ' };
  }
}
