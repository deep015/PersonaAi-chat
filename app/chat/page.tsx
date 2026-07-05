import { Suspense } from "react";
import ChatClient from "./ChatClient";

export default function ChatPage() {
  return (
    <Suspense
      fallback={
        <main className="flex h-screen items-center justify-center bg-slate-950 text-white">
          <p>Loading chat...</p>
        </main>
      }
    >
      <ChatClient />
    </Suspense>
  );
}