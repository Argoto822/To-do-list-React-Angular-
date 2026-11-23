export type Priority = 'low' | 'medium' | 'high';
export type TaskStatus = 'pending' | 'completed';

export interface Task {
  id: number;
  title: string;
  dueDate: string; 
  priority: Priority;
  status: TaskStatus;
}