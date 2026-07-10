
"use client";

import { useSearchParams } from "next/navigation";
import { useState } from "react";
import Link from "next/link";
import { ArrowLeft, Sparkles } from "lucide-react";

import ChatInput from "@/components/ChatInput";
import MessageBubble from "@/components/MessageBubble";
import { Message } from "@/lib/types";

export default function ChatClient() {
  const searchParams = useSearchParams();

  const persona = searchParams.get("persona") || "hitesh";

  const personaName =
    persona === "hitesh"
      ? "Hitesh Choudhary"
      : "Piyush Garg";

  const avatar = persona === "hitesh" ? "👨‍🏫" : "👨‍💻";

  const suggestions =
    persona === "hitesh"
      ? [
          "How should I learn React?",
          "Explain JavaScript Closures",
          "Give me a MERN roadmap",
          "Career advice for beginners",
        ]
      : [
          "Explain Docker",
          "System Design basics",
          "Build scalable APIs",
          "Node.js best practices",
        ];

const [messages, setMessages] = useState<Message[]>([
  {
    role: "assistant",
    content: `Hello ji 👋

I'm your AI mentor inspired by ${personaName}.

Feel free to ask anything about web development, programming, projects, career guidance or software engineering.`,
    timestamp: Date.now(),
  },
]);

  const [loading, setLoading] = useState(false);

  const handleSend = async (text: string) => {
  if (!text.trim()) return;

  const userMessage: Message = {
    role: "user",
    content: text,
    timestamp: Date.now(),
  };

  const updatedMessages: Message[] = [
    ...messages,
    userMessage,
  ];

  setMessages(updatedMessages);
  setLoading(true);

  try {
    const response = await fetch("/api/chat", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        persona,
        message: text,
        history: updatedMessages,
      }),
    });

    const data = await response.json();

    const assistantMessage: Message = {
      role: "assistant",
      content:
        data.message ||
        "Sorry, I couldn't generate a response.",
      timestamp: Date.now(),
    };

    setMessages([
      ...updatedMessages,
      assistantMessage,
    ]);
  } catch (error) {
    console.error(error);

    const errorMessage: Message = {
      role: "assistant",
      content:
        "Something went wrong. Please try again.",
      timestamp: Date.now(),
    };

    setMessages([
      ...updatedMessages,
      errorMessage,
    ]);
  } finally {
    setLoading(false);
  }
};

  return (
    <main className="flex h-screen flex-col bg-slate-950 text-white">

      {/* Header */}

      <header className="sticky top-0 z-50 border-b border-slate-800 bg-slate-950/90 backdrop-blur-xl">

        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-5">

          <div className="flex items-center gap-4">

            <Link
              href="/"
              className="rounded-lg border border-slate-700 p-2 transition hover:bg-slate-800"
            >
              <ArrowLeft size={18} />
            </Link>

            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-br from-indigo-500 to-purple-600 text-2xl">

              {avatar}

            </div>

            <div>

              <h1 className="text-xl font-bold">

                {personaName}

              </h1>

              <p className="text-sm text-slate-400">

                AI Mentor • Online

              </p>

            </div>

          </div>

          <div className="hidden items-center gap-2 rounded-full border border-green-500/30 bg-green-500/10 px-4 py-2 text-sm text-green-400 md:flex">

            <Sparkles size={16} />

            Powered by Gemini

          </div>

        </div>

      </header>

      {/* Chat */}

      <section className="mx-auto flex w-full max-w-6xl flex-1 flex-col overflow-y-auto px-5 py-8">

        {messages.length === 1 && (
          <>

            <div className="mb-10 rounded-3xl border border-slate-800 bg-slate-900 p-8">

              <h2 className="text-3xl font-bold">

                Welcome 👋

              </h2>

              <p className="mt-4 leading-8 text-slate-400">

                Ask questions related to React, Node.js,
                JavaScript, System Design, Career,
                Projects or Interview preparation.

              </p>

            </div>

            <div className="mb-10">

              <p className="mb-4 text-sm uppercase tracking-widest text-slate-500">

                Suggested Questions

              </p>

              <div className="flex flex-wrap gap-3">

                {suggestions.map((item) => (
                  <button
                    key={item}
                    onClick={() => handleSend(item)}
                    className="rounded-full border border-slate-700 bg-slate-900 px-5 py-3 text-sm transition hover:border-indigo-500 hover:bg-indigo-500/10"
                  >
                    {item}
                  </button>
                ))}

              </div>

            </div>

          </>
        )}

        <div className="space-y-6">

          {messages.map((message, index) => (
            <MessageBubble
              key={index}
              message={message}
            />
          ))}
{loading && (
  <MessageBubble
    message={{
      role: "assistant",
      content: "Thinking...",
      timestamp: Date.now(),
    }}
  />
)}

        </div>

      </section>

      <ChatInput onSend={handleSend} />

    </main>
  );
}

