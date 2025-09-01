"use client";

import { CirclePlus, Rocket } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";

export default function Header() {
  const pathname = usePathname();
  const showCreate = pathname === "/";

  return (
    <header className="pt-16 pb-20 bg-[#0D0D0D] relative">
      <div className="mx-auto flex max-w-3xl flex-col items-center px-4">
        <div className="flex items-center gap-5">
          <Rocket size={40} color="#48A8DE"/>
          <h1 className="text-6xl font-extrabold text-nooro-blue">Todo <span className="text-nooro-purple">App</span></h1>
        </div>

        {showCreate && (
          <Link
            href="/create"
            className="mt-8 w-full max-w-2xl flex items-center justify-center gap-3 rounded-xl bg-[#1e6f9f] px-6 py-5 text-center font-semibold shadow-md transition hover:bg-sky-600 absolute top-35"
          >
            <span className="inline-flex items-center justify-center gap-2">
              Create Task
            </span>
            <CirclePlus />
          </Link>
        )}
      </div>
    </header>
  );
}
