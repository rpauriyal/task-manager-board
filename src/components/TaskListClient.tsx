// src/components/TaskListClient.tsx
'use client';

import { useOptimistic } from 'react';

type Task = {
  id: string;
  title: string;
  priority: string;
  done: boolean;
};

export default function TaskListClient({ initialTasks }: { initialTasks: Task[] }) {
  // useOptimistic takes (current state, updateFn)
  const [optimisticTasks, addOptimisticTask] = useOptimistic(
    initialTasks,
    (currentTasks, newTask: Task) => [newTask, ...currentTasks]
  );

  return (
    <ul className="space-y-2 max-w-md">
      {optimisticTasks.map((task) => (
        <li
          key={task.id}
          className="p-3 bg-white border border-slate-200 rounded-lg shadow-sm flex items-center justify-between"
        >
          <span className="text-sm font-medium text-slate-700">{task.title}</span>
          <span className="text-xs px-2 py-1 bg-slate-100 text-slate-600 rounded">
            {task.priority}
          </span>
        </li>
      ))}
    </ul>
  );
}