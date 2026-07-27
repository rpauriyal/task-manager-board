// src/components/TaskListWrapper.tsx
'use client';

import { useOptimistic, useState, useTransition } from 'react';
import AddTaskForm from './AddTaskForm';
import { addTask } from '@/app/dashboard/tasks/actions';

type Task = {
  id: string;
  title: string;
  priority: string;
  done: boolean;
};

export default function TaskListWrapper({ initialTasks }: { initialTasks: Task[] }) {
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [, startTransition] = useTransition();

  const [optimisticTasks, addOptimisticTask] = useOptimistic(
    initialTasks,
    (state, newTitle: string) => [
      {
        id: Math.random().toString(),
        title: newTitle,
        priority: 'Medium',
        done: false,
      },
      ...state,
    ]
  );

  async function handleAddTask(formData: FormData) {
    const title = formData.get('title') as string;
    if (!title) return;

    setErrorMessage(null);

    // Wrap the action in startTransition so React tracks optimistic rollback
    startTransition(async () => {
      // 1. Optimistically add item to UI immediately
      addOptimisticTask(title);

      try {
        // 2. Call server action
        await addTask(formData);
      } catch (err: any) {
        // 3. If server fails, set error message
        // React automatically rolls back optimisticTasks to initialTasks!
        setErrorMessage(err.message || 'Something went wrong');
      }
    });
  }

  return (
    <div className="max-w-md">
      {errorMessage && (
        <div className="p-3 mb-4 text-xs text-red-600 bg-red-50 border border-red-200 rounded-md">
          ⚠️ {errorMessage}
        </div>
      )}

      <AddTaskForm onFormSubmit={handleAddTask} />

      <ul className="space-y-2">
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
    </div>
  );
}