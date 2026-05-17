export declare class CreateTaskDto {
    title: string;
    description?: string;
    priority: 'low' | 'medium' | 'high';
    status?: 'todo' | 'in_progress' | 'done';
}
