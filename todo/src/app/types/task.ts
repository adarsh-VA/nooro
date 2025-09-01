export type Task = {
  id: number;
  title: string;
  description?: string | null;
  color?: string | null;
  completed: boolean;
  createdAt: string;
  updatedAt: string;
};

export type Summary = {
  total: number;
  completed: number;
  pending: number;
  byColor: { color: string | null; count: number }[];
};
