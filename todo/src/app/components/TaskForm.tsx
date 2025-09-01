'use client';

import { useState } from 'react';

export default function TaskForm({
  onCreate,
}: {
  onCreate: (title: string, description?: string, color?: string) => Promise<void> | void;
}) {
  const [title, setTitle] = useState('');
  const [desc, setDesc] = useState('');
  const [color, setColor] = useState('');

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    if (!title.trim()) return;
    await onCreate(title.trim(), desc.trim() || undefined, color.trim() || undefined);
    setTitle('');
    setDesc('');
    setColor('');
  }

  return (
    <form onSubmit={submit} className="grid gap-3 rounded-xl border p-4">
      <div>
        <label className="block text-sm font-medium">Title</label>
        <input
          className="mt-1 w-full rounded-md border px-3 py-2"
          placeholder="Buy milk"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          required
        />
      </div>
      <div>
        <label className="block text-sm font-medium">Description</label>
        <textarea
          className="mt-1 w-full rounded-md border px-3 py-2"
          placeholder="Optional details…"
          value={desc}
          onChange={(e) => setDesc(e.target.value)}
          rows={3}
        />
      </div>
      <div className="flex items-center gap-3">
        <div className="grow">
          <label className="block text-sm font-medium">Color</label>
          <input
            className="mt-1 w-full rounded-md border px-3 py-2"
            placeholder="e.g. red or #ff0000"
            value={color}
            onChange={(e) => setColor(e.target.value)}
          />
        </div>
        <div className="mt-6 h-10 w-10 rounded-full border" style={{ background: color || '#fff' }} />
      </div>
      <div className="flex justify-end">
        <button
          type="submit"
          className="rounded-lg bg-black px-4 py-2 text-white hover:opacity-90"
        >
          Add
        </button>
      </div>
    </form>
  );
}
