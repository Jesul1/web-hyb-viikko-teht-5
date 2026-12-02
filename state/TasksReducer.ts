
export type Task = { id: number; task: string; completed: boolean };

export type TaskAction =
  | { type: 'add'; task: Task }
  | { type: 'toggle'; id: number }
  | { type: 'remove'; id: number };

export function tasksReducer(state: Task[], action: TaskAction): Task[] {
  switch (action.type) {
    case 'add':
      return [...state, action.task];

    case 'toggle':
      return state.map(item =>
        item.id === action.id
          ? { ...item, completed: !item.completed }
          : item
      );
    
    case 'remove':
      return state.filter(item => item.id !== action.id);
    };
}