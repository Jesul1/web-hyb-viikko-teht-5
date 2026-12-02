import { useReducer, useRef, useState } from 'react';
import { tasksReducer, type Task } from '../state/TasksReducer';

export function useTodos() {
  const [task, setTask] = useState('');
  const [tasks, reducer] = useReducer(tasksReducer, []);
  const nextId = useRef(0);

  function addTask() {
    const description = task.trim();
    if (!description) return;

    const newTask: Task = {
      id: nextId.current++,
      task: description,
      completed: false,
    };

    reducer({ type: 'add', task: newTask });
    setTask('');
  }

  function toggleTask(id: number) {
    reducer({ type: 'toggle', id });
  }

  function removeTask(id: number) {
    reducer({ type: 'remove', id });
  }

  return { task, setTask, tasks, addTask, toggleTask, removeTask };
}