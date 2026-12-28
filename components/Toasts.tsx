"use client";

import { useStore } from "@/lib/store";
import { CheckIcon } from "./Icons";

export default function Toasts() {
  const { toasts } = useStore();
  return (
    <div className="pointer-events-none fixed bottom-4 right-4 z-[90] flex flex-col gap-2">
      {toasts.map((t) => (
        <div
          key={t.id}
          className="flex animate-toast-in items-center gap-2 bg-fcr-ink px-4 py-3 text-sm font-semibold text-white shadow-pop"
        >
          <CheckIcon className="h-4 w-4 text-fcr-orange" />
          {t.message}
        </div>
      ))}
    </div>
  );
}
