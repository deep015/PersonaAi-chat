"use client";

import { useSearchParams } from "next/navigation";
import { useState } from "react";
import ChatInput from "@/components/ChatInput";
import MessageBubble from "@/components/MessageBubble";
import { Message } from "@/lib/types";

export default function ChatPage() {
  const searchParams = useSearchParams();

  const persona = searchParams.get("persona") || "hitesh";

  const personaName =
    persona === "hitesh"
      ? "Hitesh Choudhary"
      : "Piyush Garg";

  const [messages, setMessages] = useState<Message[]>([
    {
      role: "assistant",
      content: `Hi! I'm ${personaName}. Ask me anything.`,
    },
  ]);

const handleSend = async (text: string) => {

  const userMessage = {
    role: "user",
    content: text,
  };

  const updatedMessages = [...messages, userMessage];

  setMessages(updatedMessages);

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

  setMessages([
    ...updatedMessages,
    {
      role: "assistant",
      content: data.message,
    },
  ]);
};

  return (
    <main className="flex h-screen flex-col bg-gray-100">

      <header className="border-b bg-white p-5">

        <h1 className="text-2xl font-bold">
          {personaName}
        </h1>

      </header>

      <section className="flex-1 space-y-4 overflow-y-auto p-6">

        {messages.map((message, index) => (
          <MessageBubble
            key={index}
            message={message}
          />
        ))}

      </section>

      <ChatInput onSend={handleSend} />

    </main>
  );
}