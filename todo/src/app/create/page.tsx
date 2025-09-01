"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { api } from "@/app/utils/api";
import { ArrowLeft, CirclePlus } from "lucide-react";

const COLORS = [
  "#ef4444", // red
  "#f59e0b", // orange
  "#fbbf24", // yellow
  "#22c55e", // green
  "#3b82f6", // blue
  "#8b5cf6", // purple
  "#f43f5e", // pink
  "#a07c5a", // brown-ish
];

export default function CreatePage() {
  const router = useRouter();
  const [title, setTitle] = useState("");
  const [desc, setDesc] = useState("");
  const [color, setColor] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  const canSave = title.trim().length > 0 && !busy;

  async function save() {
    if (!canSave) return;
    setBusy(true);
    try {
      await api.createTodo({
        title: title.trim(),
        description: desc.trim() || undefined,
        color: color || undefined,
      });
      router.push("/");
      router.refresh();
    } catch (e: any) {
      alert(e?.message ?? "Failed to create task");
    } finally {
      setBusy(false);
    }
  }

  return (
    <main className="mx-auto w-full max-w-3xl mt-5">
      <div className="px-6">
        <Link href="/" className="inline-flex items-center gap-2 text-white/80 hover:text-white">
          <ArrowLeft />
        </Link>
      </div>

      <div className="p-6">
        <label className="block text-sm font-semibold text-nooro-blue">Title</label>
        <input
          className="mt-2 w-full rounded-lg border border-white/10 bg-[#1a1b20] px-3 py-2 text-sm outline-none placeholder:text-white/30 focus:border-sky-600"
          placeholder="Ex. Brush you teeth"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />

        <label className="mt-5 block text-sm font-semibold text-nooro-blue">Description</label>
        <textarea
          className="mt-2 w-full rounded-lg border border-white/10 bg-[#1a1b20] px-3 py-2 text-sm outline-none placeholder:text-white/30 focus:border-sky-600"
          placeholder="Optional details…"
          rows={3}
          value={desc}
          onChange={(e) => setDesc(e.target.value)}
        />

        <label className="mt-5 block text-sm font-semibold text-white/80">Color</label>
        <div className="mt-3 flex flex-wrap gap-4">
          {COLORS.map((c) => (
            <button
              key={c}
              type="button"
              aria-label={`Select ${c}`}
              onClick={() => setColor(c)}
              className={`h-10 w-10 rounded-full transition
                ${color === c ? "ring-2 ring-white" : "ring-0"}
              `}
              style={{ background: c }}
            />
          ))}
        </div>

        <button
          onClick={save}
          disabled={!canSave}
          className="mt-6 w-full rounded-xl bg-sky-700 px-6 py-3 text-center text-base font-semibold shadow-md transition hover:bg-sky-600 disabled:cursor-not-allowed disabled:opacity-50"
        >
          <span className="inline-flex items-center justify-center gap-2">
            Add Task <CirclePlus size={18}/>
          </span>
        </button>
      </div>
    </main>
  );
}
