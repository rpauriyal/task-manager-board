import { prisma } from "@/lib/prisma";
import { Show, SignInButton, UserButton } from "@clerk/nextjs";
import { auth } from "@clerk/nextjs/server";
import { revalidatePath } from "next/cache";
import TaskList from "./TaskList";

type PageProps = {
  searchParams: Promise<{
    search?: string;
    priority?: string;
  }>;
};

// Data fetching helper
async function getTasks(search?: string, priority?: string) {
  const { userId } = await auth();
  if (!userId) return [];

  return await prisma.task.findMany({
    where: {
      userId,
      ...(search
        ? { title: { contains: search, mode: "insensitive" } }
        : {}),
      ...(priority && priority !== "All" ? { priority } : {}),
    },
    orderBy: { createdAt: "desc" },
  });
}

// Server Action: Add Task
async function addTask(formData: FormData) {
  "use server";
  const { userId } = await auth();
  if (!userId) return;

  const title = formData.get("title") as string;
  const priority = formData.get("priority") as string;
  if (!title) return;

  await prisma.task.create({
    data: { title, priority: priority || "Medium", userId },
  });
  revalidatePath("/dashboard/tasks");
}

// Server Action: Delete Task
async function deleteTask(formData: FormData) {
  "use server";
  const { userId } = await auth();
  if (!userId) return;

  const id = formData.get("id") as string;
  if (!id) return;

  await prisma.task.deleteMany({ where: { id, userId } });
  revalidatePath("/dashboard/tasks");
}

// Server Action: Toggle Task Completion
async function toggleTask(formData: FormData) {
  "use server";
  const { userId } = await auth();
  if (!userId) return;

  const id = formData.get("id") as string;
  const currentStatus = formData.get("isCompleted") === "true";
  if (!id) return;

  await prisma.task.updateMany({
    where: { id, userId },
    data: { done: !currentStatus },
  });
  revalidatePath("/dashboard/tasks");
}

export default async function TasksPage({ searchParams }: PageProps) {
  const params = await searchParams;
  const search = params.search || "";
  const priority = params.priority || "All";

  const tasks = await getTasks(search, priority);

  return (
    <div className="min-h-screen bg-slate-50 p-6 md:p-10">
      <div className="mx-auto max-w-2xl rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
        
        {/* --- HEADER --- */}
        <header className="mb-6 flex items-center justify-between border-b border-slate-100 pb-4">
          <div>
            <h1 className="text-2xl font-bold tracking-tight text-slate-900">Task Board</h1>
            <p className="text-sm text-slate-500">Manage your daily priorities effortlessly</p>
          </div>
          <div>
            <Show when="signed-out">
              <SignInButton mode="modal">
                <button className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-blue-700">
                  Sign In
                </button>
              </SignInButton>
            </Show>
            <Show when="signed-in">
              <UserButton />
            </Show>
          </div>
        </header>

        {/* --- SEARCH & FILTER BAR --- */}
        <form method="GET" className="mb-6 flex flex-wrap gap-2 rounded-lg bg-slate-100 p-2">
          <input
            type="text"
            name="search"
            defaultValue={search}
            placeholder="Search tasks..."
            className="flex-1 rounded-md border border-slate-200 bg-white px-3 py-2 text-sm text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          <select
            name="priority"
            defaultValue={priority}
            className="rounded-md border border-slate-200 bg-white px-3 py-2 text-sm text-slate-700 focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="All">All Priorities</option>
            <option value="Low">Low</option>
            <option value="Medium">Medium</option>
            <option value="High">High</option>
          </select>
          <button
            type="submit"
            className="rounded-md bg-slate-800 px-4 py-2 text-sm font-medium text-white transition hover:bg-slate-900"
          >
            Filter
          </button>
        </form>

        {/* --- ADD TASK FORM --- */}
        <form action={addTask} className="mb-6 flex gap-2">
          <input
            type="text"
            name="title"
            placeholder="What needs to be done?"
            required
            className="flex-1 rounded-md border border-slate-300 px-3 py-2 text-sm focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
          />
          <select
            name="priority"
            className="rounded-md border border-slate-300 bg-white px-3 py-2 text-sm text-slate-700 focus:outline-none focus:ring-1 focus:ring-blue-500"
          >
            <option value="Low">Low</option>
            <option value="Medium">Medium</option>
            <option value="High">High</option>
          </select>
          <button
            type="submit"
            className="rounded-md bg-blue-600 px-4 py-2 text-sm font-medium text-white transition hover:bg-blue-700"
          >
            Add
          </button>
        </form>

        {/* --- TASK LIST --- */}
        {tasks.length === 0 ? (
          <div className="py-12 text-center text-slate-400">
            <p className="text-sm">No tasks found.</p>
          </div>
        ) : (
          <TaskList
            tasks={tasks}
            toggleTaskAction={toggleTask}
            deleteTaskAction={deleteTask}
          />
        )}
      </div>
    </div>
  );
}