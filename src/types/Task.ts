export type Task = {
  id: string;
  title: string;
  description?: string;
  content?: string;
  deadline?: string;
  status: 'pending' | 'done';
  createdAt: string;
};
