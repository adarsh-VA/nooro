"use client";

import { useEffect, useMemo, useState } from "react";
import { api } from "@/app/utils/api";
import { Task } from "../types/task";
import { CircleCheck, ClipboardList, FilePenLine, Trash2 } from "lucide-react";
import { useRouter } from "next/navigation";

export default function HomeClient() {
  const [todos, setTodos] = useState<Task[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [showForm, setShowForm] = useState(false);
  const [title, setTitle] = useState("");
  const [desc, setDesc] = useState("");
  const router = useRouter();

  const completedCount = useMemo(
    () => todos.filter((t) => t.completed).length,
    [todos]
  );

  async function load() {
    setLoading(true);
    setError(null);
    try {
      const data = await api.listTodos();
      setTodos(data);
    } catch (e: unknown) {
      setError(e instanceof Error ? e.message : "Failed to load");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    load();
  }, []);

  async function handleCreate() {
    if (!title.trim()) return;
    try {
      const created = await api.createTodo({
        title: title.trim(),
        description: desc.trim() || undefined,
      });
      setTodos((prev) => [created, ...prev]);
      setTitle("");
      setDesc("");
      setShowForm(false);
    } catch (e: unknown) {
      alert(e instanceof Error ? e.message : "Failed to create");
    }
  }

  async function toggleCompleted(id: number, next: boolean) {
    setTodos((prev) => prev.map((t) => (t.id === id ? { ...t, completed: next } : t)));
    try {
      await api.updateTodo(id, { completed: next });
    } catch {
      setTodos((prev) => prev.map((t) => (t.id === id ? { ...t, completed: !next } : t)));
      alert("Failed to update");
    }
  }

  async function handleDelete(id: number) {
    if (window.confirm("Are you sure you want to delete this task?")) {
      const keep = todos;
      setTodos((prev) => prev.filter((t) => t.id !== id));
      try {
        await api.deleteTodo(id);
      } catch {
        setTodos(keep);
        alert("Failed to delete");
      }
    }
  }

  return (
    <div className="text-white">
      <header className="pt-16 pb-8">
        <div className="mx-auto flex max-w-3xl flex-col items-center px-4">
          {showForm && (
            <div className="mt-4 w-full max-w-2xl rounded-xl border border-white/10 bg-[#111216] p-4">
              <label className="block text-sm text-white/80">Title</label>
              <input
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="Buy milk"
                className="mt-1 w-full rounded-lg border border-white/10 bg-[#0e0f13] px-3 py-2 text-sm outline-none focus:border-sky-600"
              />
              <label className="mt-3 block text-sm text-white/80">Description</label>
              <textarea
                value={desc}
                onChange={(e) => setDesc(e.target.value)}
                rows={3}
                placeholder="Optional details…"
                className="mt-1 w-full resize-none rounded-lg border border-white/10 bg-[#0e0f13] px-3 py-2 text-sm outline-none focus:border-sky-600"
              />
              <div className="mt-3 flex justify-end gap-2">
                <button
                  onClick={() => {
                    setShowForm(false);
                    setTitle("");
                    setDesc("");
                  }}
                  className="rounded-lg border border-white/10 px-4 py-2 text-sm text-white/80 hover:bg-white/5"
                >
                  Cancel
                </button>
                <button
                  onClick={handleCreate}
                  className="rounded-lg bg-sky-700 px-4 py-2 text-sm font-semibold hover:bg-sky-600"
                >
                  Save
                </button>
              </div>
            </div>
          )}
        </div>
      </header>

      <main className="mx-auto w-full max-w-3xl px-4 pb-16">
        <div className="mb-3 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="text-sm font-semibold text-nooro-blue">Tasks</span>
            <Pill muted>{todos.length}</Pill>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-sm font-semibold text-nooro-purple">Completed</span>
            <Pill muted>
              {completedCount} of {todos.length}
            </Pill>
          </div>
        </div>

        <div className="space-y-4">
          {loading && (
            <div className="rounded-xl border border-white/10 bg-[#101116] p-6 text-sm text-white/60">
              Loading…
            </div>
          )}
          {error && (
            <div className="rounded-xl border border-red-500/20 bg-red-500/10 p-4 text-sm text-red-300">
              {error}
            </div>
          )}
          {!loading && !error && todos.length === 0 && (
            <div className="text-center text-gray-500 mt-5">
              <ClipboardList size={70} color="gray" className="mx-auto"/>
              <h1 className="mt-5 font-semibold">You don't have any tasks registered yet.</h1>
              <p>Create tasks and organize your to-do items.</p>
            </div>
          )}

          {todos.map((t) => (
            <TaskRow
              key={t.id}
              todo={t}
              onToggle={(next) => toggleCompleted(t.id, next)}
              onDelete={() => handleDelete(t.id)}
              onEdit={() => router.push(`/edit/${t.id}`)}
            />
          ))}
        </div>
      </main>
    </div>
  );
}

function Pill({
  children,
  muted,
}: {
  children: React.ReactNode;
  muted?: boolean;
}) {
  return (
    <span
      className={`inline-flex items-center rounded-full px-2 py-0.5 text-[11px] font-semibold ${
        muted
          ? "bg-white/10 text-white/70"
          : "bg-sky-600/20 text-sky-300 ring-1 ring-inset ring-sky-600/30"
      }`}
    >
      {children}
    </span>
  );
}

function TaskRow({
  todo,
  onToggle,
  onDelete,
  onEdit,
}: {
  todo: Task;
  onToggle: (next: boolean) => void | Promise<void>;
  onDelete: () => void | Promise<void>;
  onEdit: () => void | Promise<void>;
}) {
  return (
    <div className="group flex items-start gap-3 rounded-xl border border-white/10 bg-[#262626] p-4 shadow-[0_2px_12px_rgba(0,0,0,0.35)]">
      <button
        aria-label={todo.completed ? "Mark as pending" : "Mark as completed"}
        onClick={() => onToggle(!todo.completed)}
        className={`mt-1 inline-flex  items-center justify-center rounded-full transition
          ${
            todo.completed
              ? ""
              : "h-5 w-5 border border-nooro-blue bg-transparent hover:border-blue-300"
          }`}
      >
        {todo.completed && (
         <CircleCheck color="#5e60ce" size={23}/>
        )}
      </button>

      <div className="flex-1">
        <div
          className={`text-[15px] leading-snug ${
            todo.completed ? "text-white/50 line-through" : "text-white/90"
          }`}
        >
          {todo.title}
        </div>
        {todo.description ? (
          <p
            className={`mt-1 text-[13px] leading-snug ${
              todo.completed ? "text-white/30 line-through" : "text-white/70"
            }`}
          >
            {todo.description}
          </p>
        ) : null}
      </div>

      <div className="flex gap-2">
        <button
          onClick={onEdit}
          aria-label="Edit task"
          className="rounded-lg p-1 text-white/40 transition hover:bg-white/5 hover:text-white/80"
        >
          <FilePenLine size={20}/>
        </button>
        <button
          onClick={onDelete}
          aria-label="Delete task"
          className="rounded-lg p-1 text-white/40 transition hover:bg-white/5 hover:text-white/80"
        >
          <Trash2 size={20} />
        </button>
      </div>  
    </div>
  );
}
