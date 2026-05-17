import { Task } from './task.entity';
import { CreateTaskDto } from './dto/create-task.dto';
import { UpdateTaskDto } from './dto/update-task.dto';
export declare class TasksService {
    private tasks;
    private nextId;
    findAll(status?: string, priority?: string, search?: string): Task[];
    findOne(id: number): Task;
    create(dto: CreateTaskDto): Task;
    update(id: number, dto: UpdateTaskDto): Task;
    remove(id: number): {
        message: string;
    };
}
