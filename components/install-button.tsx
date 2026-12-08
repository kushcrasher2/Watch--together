"use client";

import { useEffect, useState } from "react";
import { Download } from "lucide-react";

interface PromptEvent extends Event {
  prompt: () => Promise<void>;
}

export function InstallButton() {
  const [event, setEvent] = useState<PromptEvent | null>(null);
  const [installed, setInstalled] = useState(false);

  useEffect(() => {
    const onPrompt = (e: Event) => {
      e.preventDefault();
      setEvent(e as PromptEvent);
    };
    const onInstalled = () => setInstalled(true);
    window.addEventListener("beforeinstallprompt", onPrompt);
    window.addEventListener("appinstalled", onInstalled);
    return () => {
      window.removeEventListener("beforeinstallprompt", onPrompt);
      window.removeEventListener("appinstalled", onInstalled);
    };
  }, []);

  if (!event || installed) return null;

  return (
    <button
      onClick={async () => {
        await event.prompt();
        setInstalled(true);
      }}
      className="mt-3 flex w-full items-center justify-center gap-2 rounded-xl border border-violet-500/30 bg-violet-600/15 px-3 py-2 text-xs font-semibold text-violet-200 hover:bg-violet-600/25"
    >
      <Download className="size-3.5" /> Install app
    </button>
  );
}