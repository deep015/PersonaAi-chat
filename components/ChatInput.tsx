"use client";

import { useState } from "react";

type Props = {
  onSend: (message: string) => void;
};

export default function ChatInput({ onSend }: Props) {
  const [input, setInput] = useState("");

  const handleSend = () => {
    if (!input.trim()) return;

    onSend(input);

    setInput("");
  };

  return (
    <div className="flex gap-3 border-t p-4">

      <input
        value={input}
        onChange={(e) => setInput(e.target.value)}
        placeholder="Ask something..."
        className="flex-1 rounded-lg border px-4 py-3 outline-none"
      />

      <button
        onClick={handleSend}
        className="rounded-lg bg-black px-6 py-3 text-white"
      >
        Send
      </button>

    </div>
  );
}