import { Message } from "@/lib/types";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";

type Props = {
  message: Message;
};

export default function MessageBubble({ message }: Props) {
  const isUser = message.role === "user";

  return (
    <div
      className={`flex w-full ${
        isUser ? "justify-end" : "justify-start"
      }`}
    >
      <div
        className={`flex max-w-4xl items-start gap-4 ${
          isUser ? "flex-row-reverse" : ""
        }`}
      >
        {/* Avatar */}
        <div
          className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-full text-lg font-bold shadow-lg ${
            isUser
              ? "bg-gradient-to-br from-blue-500 to-indigo-600 text-white"
              : "bg-gradient-to-br from-violet-500 to-purple-600 text-white"
          }`}
        >
          {isUser ? "🧑" : "🤖"}
        </div>

        {/* Message */}
        <div
          className={`rounded-3xl px-5 py-4 shadow-md ${
            isUser
              ? "bg-blue-600 text-white"
              : "border border-slate-700 bg-slate-900 text-slate-100"
          }`}
        >
          <div className="prose prose-sm max-w-none prose-invert">
            <ReactMarkdown remarkPlugins={[remarkGfm]}>
              {message.content}
            </ReactMarkdown>
          </div>

          <p
            className={`mt-3 text-xs ${
              isUser ? "text-blue-100" : "text-slate-400"
            }`}
          >
            {new Date(message.timestamp).toLocaleTimeString("en-IN", {
              hour: "2-digit",
              minute: "2-digit",
              hour12: true,
            })}
          </p>
        </div>
      </div>
    </div>
  );
}