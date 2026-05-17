export type Priority = 'low' | 'medium' | 'high';
export type Status   = 'todo' | 'in_progress' | 'done';

export interface Task {
  id:          number;
  title:       string;
  description: string;
  priority:    Priority;
  status:      Status;
  createdAt:   string;
}

export interface TaskFilters {
  search?:   string;
  status?:   Status | '';
  priority?: Priority | '';
}
