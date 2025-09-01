'use client';

import { useState } from 'react';
import type { Task } from '@/app/types/task';

export default function TaskItem({
  todo,
  onToggle,
  onUpdate,
  onDelete,
}: {
  todo: Task;
  onToggle: (next: boolean) => Promise<void> | void;
  onUpdate: (patch: Partial<Task>) => Promise<void> | void;
  onDelete: () => Promise<void> | void;
}) {
  const [editing, setEditing] = useState(false);
  const [title, setTitle] = useState(todo.title);
  const [desc, setDesc] = useState(todo.description || '');
  const [color, setColor] = useState(todo.color || '');

  async function save() {
    if (!title.trim()) return;
    await onUpdate({ title: title.trim(), description: desc.trim() || null, color: color || null });
    setEditing(false);
  }

  return (
    <li className="rounded-lg border p-3">
      <div className="flex items-start gap-3">
        <input
          type="checkbox"
          checked={todo.completed}
          onChange={(e) => onToggle(e.target.checked)}
          className="mt-1 h-5 w-5"
        />

        <div className="flex-1">
          {!editing ? (
            <>
              <div className="flex items-center gap-2">
                <span className={`text-lg font-medium ${todo.completed ? 'line-through text-gray-500' : ''}`}>
                  {todo.title}
                </span>
                {todo.color ? (
                  <span
                    className="inline-block h-4 w-4 rounded-full border"
                    title={todo.color}
                    style={{ background: todo.color }}
                  />
                ) : null}
              </div>
              {todo.description ? (
                <p className={`text-sm ${todo.completed ? 'line-through text-gray-400' : 'text-gray-700'}`}>
                  {todo.description}
                </p>
              ) : null}
              <div className="mt-2 flex gap-2">
                <button className="rounded-md border px-2 py-1 text-sm hover:bg-gray-50" onClick={() => setEditing(true)}>
                  Edit
                </button>
                <button
                  className="rounded-md border px-2 py-1 text-sm text-red-600 hover:bg-red-50"
                  onClick={onDelete}
                >
                  Delete
                </button>
              </div>
            </>
          ) : (
            <div className="grid gap-2">
              <input
                className="w-full rounded-md border px-3 py-2"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
              />
              <textarea
                className="w-full rounded-md border px-3 py-2"
                value={desc}
                rows={2}
                onChange={(e) => setDesc(e.target.value)}
              />
              <div className="flex items-center gap-3">
                <input
                  className="w-full rounded-md border px-3 py-2"
                  value={color}
                  onChange={(e) => setColor(e.target.value)}
                  placeholder="e.g. blue or #2196f3"
                />
                <div className="h-8 w-8 rounded-full border" style={{ background: color || '#fff' }} />
              </div>
              <div className="mt-1 flex gap-2">
                <button
                  className="rounded-md bg-black px-3 py-1 text-white hover:opacity-90"
                  onClick={save}
                >
                  Save
                </button>
                <button
                  className="rounded-md border px-3 py-1 hover:bg-gray-50"
                  onClick={() => {
                    setEditing(false);
                    setTitle(todo.title);
                    setDesc(todo.description || '');
                    setColor(todo.color || '');
                  }}
                >
                  Cancel
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </li>
  );
}
