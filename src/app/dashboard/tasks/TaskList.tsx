"use client";

import { useOptimistic, startTransition } from "react";

type Task = {
  id: string;
  title: string;
  priority: string;
  done: boolean;
};

type TaskListProps = {
  tasks: Task[];
  toggleTaskAction: (formData: FormData) => Promise<void>;
  deleteTaskAction: (formData: FormData) => Promise<void>;
};

export default function TaskList({
  tasks,
  toggleTaskAction,
  deleteTaskAction,
}: TaskListProps) {
  // Setup Optimistic State
  const [optimisticTasks, setOptimisticTasks] = useOptimistic(
    tasks,
    (currentTasks, action: { type: "toggle" | "delete"; id: string }) => {
      if (action.type === "delete") {
        return currentTasks.filter((t) => t.id !== action.id);
      }
      if (action.type === "toggle") {
        return currentTasks.map((t) =>
          t.id === action.id ? { ...t, done: !t.done } : t
        );
      }
      return currentTasks;
    }
  );

  return (
    <ul className="space-y-2">
      {optimisticTasks.map((task) => (
        <li
          key={task.id}
          className={`flex items-center justify-between rounded-lg border p-3 transition ${
            task.done
              ? "border-slate-200 bg-slate-50 opacity-60"
              : "border-slate-200 bg-white hover:border-slate-300"
          }`}
        >
          <div className="flex items-center gap-3">
            <span
              className={`text-sm font-medium ${
                task.done ? "line-through text-slate-400" : "text-slate-800"
              }`}
            >
              {task.title}
            </span>
            <span
              className={`rounded-full px-2 py-0.5 text-xs font-semibold ${
                task.priority === "High"
                  ? "bg-red-100 text-red-700"
                  : task.priority === "Medium"
                  ? "bg-amber-100 text-amber-700"
                  : "bg-emerald-100 text-emerald-700"
              }`}
            >
              {task.priority}
            </span>
          </div>

          <div className="flex items-center gap-2">
            {/* Toggle Task Form */}
            <form
              action={async (formData) => {
                startTransition(() => {
                  setOptimisticTasks({ type: "toggle", id: task.id });
                });
                await toggleTaskAction(formData);
              }}
            >
              <input type="hidden" name="id" value={task.id} />
              <input type="hidden" name="isCompleted" value={String(task.done)} />
              <button
                type="submit"
                className="rounded border border-slate-200 px-2.5 py-1 text-xs font-medium text-slate-600 transition hover:bg-slate-100"
              >
                {task.done ? "Undo" : "Done"}
              </button>
            </form>

            {/* Delete Task Form */}
            <form
              action={async (formData) => {
                startTransition(() => {
                  setOptimisticTasks({ type: "delete", id: task.id });
                });
                await deleteTaskAction(formData);
              }}
            >
              <input type="hidden" name="id" value={task.id} />
              <button
                type="submit"
                className="rounded bg-rose-50 px-2.5 py-1 text-xs font-medium text-rose-600 transition hover:bg-rose-100"
              >
                Delete
              </button>
            </form>
          </div>
        </li>
      ))}
    </ul>
  );
}