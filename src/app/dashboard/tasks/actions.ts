// src/app/dashboard/tasks/actions.ts
'use server';

import { revalidatePath } from 'next/cache';

let tasksData = [
  { id: '1', title: 'Learn Next.js Server Components', priority: 'High', done: false },
  { id: '2', title: 'Master File-System Routing', priority: 'Medium', done: true },
];

export async function getTasks() {
  return tasksData;
}

export async function addTask(formData: FormData) {
  const title = formData.get('title') as string;

  // 1. Simulate network delay (1.5 seconds)
  await new Promise((resolve) => setTimeout(resolve, 1500));

  // 2. Simulate a server-side error if the task contains the word "fail"
  if (title.toLowerCase().includes('fail')) {
    throw new Error('Server database connection failed!');
  }

  // 3. Normal save logic
  tasksData.push({
    id: Date.now().toString(),
    title: title.trim(),
    priority: 'Medium',
    done: false,
  });

  revalidatePath('/dashboard/tasks');
}