// src/components/AddTaskForm.tsx
'use client';

import { useRef } from 'react';

export default function AddTaskForm({
  onFormSubmit,
}: {
  onFormSubmit: (formData: FormData) => Promise<void>;
}) {
  const formRef = useRef<HTMLFormElement>(null);

  return (
    <form
      ref={formRef}
      action={async (formData) => {
        await onFormSubmit(formData);
        formRef.current?.reset();
      }}
      className="flex gap-2 mb-4"
    >
      <input
        type="text"
        name="title"
        placeholder="Type 'fail task' to test rollback..."
        required
        className="flex-1 px-3 py-2 border border-slate-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
      />
      <button
        type="submit"
        className="bg-blue-600 hover:bg-blue-700 text-white font-medium px-4 py-2 rounded-md text-sm transition-colors"
      >
        Add Task
      </button>
    </form>
  );
}