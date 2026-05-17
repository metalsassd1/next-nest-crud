export type Priority = 'low' | 'medium' | 'high';
export type Status = 'todo' | 'in_progress' | 'done';
export declare class Task {
    id: number;
    title: string;
    description: string;
    priority: Priority;
    status: Status;
    createdAt: string;
}
