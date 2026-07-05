"use client";

import { useRef, useState } from "react";
import { SendHorizontal } from "lucide-react";

type Props = {
  onSend: (message: string) => void;
};

export default function ChatInput({ onSend }: Props) {
  const [input, setInput] = useState("");
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  const handleSend = () => {
    if (!input.trim()) return;

    onSend(input.trim());

    setInput("");

    if (textareaRef.current) {
      textareaRef.current.style.height = "52px";
    }
  };

  const handleInput = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    setInput(e.target.value);

    e.target.style.height = "52px";
    e.target.style.height = `${e.target.scrollHeight}px`;
  };

  const handleKeyDown = (
    e: React.KeyboardEvent<HTMLTextAreaElement>
  ) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  return (
    <div className="sticky bottom-0 border-t border-slate-800 bg-slate-950/95 backdrop-blur-md">
      <div className="mx-auto max-w-5xl p-5">

        <div className="rounded-3xl border border-slate-700 bg-slate-900 shadow-xl">

          <textarea
            ref={textareaRef}
            rows={1}
            value={input}
            onChange={handleInput}
            onKeyDown={handleKeyDown}
            placeholder="Ask about React, Node.js, System Design, Career..."
            className="max-h-52 min-h-[52px] w-full resize-none rounded-t-3xl bg-transparent px-5 py-4 text-white placeholder:text-slate-500 focus:outline-none"
          />

          <div className="flex items-center justify-between border-t border-slate-800 px-4 py-3">

            <p className="text-xs text-slate-500">
              Press <span className="font-semibold">Enter</span> to send •{" "}
              <span className="font-semibold">Shift + Enter</span> for a new line
            </p>

            <button
              onClick={handleSend}
              disabled={!input.trim()}
              className="flex items-center gap-2 rounded-xl bg-indigo-600 px-5 py-2.5 text-sm font-medium text-white transition-all hover:bg-indigo-500 disabled:cursor-not-allowed disabled:bg-slate-700"
            >
              <SendHorizontal size={18} />
              Send
            </button>

          </div>

        </div>

      </div>
    </div>
  );
}