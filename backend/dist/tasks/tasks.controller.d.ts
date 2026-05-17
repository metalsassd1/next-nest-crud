import { TasksService } from './tasks.service';
import { CreateTaskDto } from './dto/create-task.dto';
import { UpdateTaskDto } from './dto/update-task.dto';
export declare class TasksController {
    private readonly tasksService;
    constructor(tasksService: TasksService);
    findAll(status?: string, priority?: string, search?: string): import("./task.entity").Task[];
    findOne(id: number): import("./task.entity").Task;
    create(dto: CreateTaskDto): import("./task.entity").Task;
    update(id: number, dto: UpdateTaskDto): import("./task.entity").Task;
    remove(id: number): {
        message: string;
    };
}
