export interface Task {
  id: string;
  text: string;
  completed: boolean;
  priority?: 'low' | 'medium' | 'high';
  dueDate?: string;
}

export interface Section {
  id: string;
  title: string;
  tasks: Task[];
  isCollapsed: boolean;
}

export interface Project {
  id: string;
  title: string;
  sections: Section[];
  createdAt: number;
  updatedAt: number;
  isPinned: boolean;
}
