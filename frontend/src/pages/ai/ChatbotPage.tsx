/**
 * Full-page AI chatbot experience (in addition to the floating
 * widget), for users who prefer a dedicated conversation view.
 */

import { useEffect, useRef, useState } from "react";
import { FiCpu, FiSend, FiUser } from "react-icons/fi";
import { useChatbot } from "@/hooks/queries/useAI";
import { Card } from "@/components/ui/Card";
import { Spinner } from "@/components/ui/Spinner";
import type { ChatMessage } from "@/types/ai";

const SUGGESTIONS = [
  "What are the temple timings usually like?",
  "How accurate is the crowd prediction?",
  "Which temples have wheelchair access?",
  "How do I register my temple?",
];

export default function ChatbotPage() {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: "welcome",
      role: "bot",
      text: "Namaste! I'm the TempleCrowdAI assistant. Ask me anything about temples, timings, crowd levels, or facilities.",
      timestamp: Date.now(),
    },
  ]);
  const [input, setInput] = useState("");
  const chatMutation = useChatbot();
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: "smooth" });
  }, [messages]);

  const sendMessage = (text: string) => {
    const trimmed = text.trim();
    if (!trimmed) return;
    setMessages((prev) => [...prev, { id: crypto.randomUUID(), role: "user", text: trimmed, timestamp: Date.now() }]);
    setInput("");
    chatMutation.mutate(
      { message: trimmed },
      {
        onSuccess: (result) => {
          setMessages((prev) => [
            ...prev,
            { id: crypto.randomUUID(), role: "bot", text: result.reply, timestamp: Date.now() },
          ]);
        },
        onError: () => {
          setMessages((prev) => [
            ...prev,
            {
              id: crypto.randomUUID(),
              role: "bot",
              text: "Sorry, something went wrong. Please try again.",
              timestamp: Date.now(),
            },
          ]);
        },
      }
    );
  };

  return (
    <div className="mx-auto max-w-3xl px-6 py-10">
      <div className="mb-6 flex items-center gap-2">
        <FiCpu className="text-primary-600" size={22} />
        <h1 className="font-display text-2xl font-bold text-gray-900 dark:text-white">AI Chatbot</h1>
      </div>

      <Card className="flex h-[32rem] flex-col overflow-hidden p-0">
        <div ref={scrollRef} className="flex-1 space-y-4 overflow-y-auto p-6">
          {messages.map((message) => (
            <div key={message.id} className={`flex gap-3 ${message.role === "user" ? "flex-row-reverse" : ""}`}>
              <div
                className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full ${
                  message.role === "user"
                    ? "bg-primary-100 text-primary-600 dark:bg-primary-500/15"
                    : "bg-gray-100 text-gray-500 dark:bg-gray-800"
                }`}
              >
                {message.role === "user" ? <FiUser size={14} /> : <FiCpu size={14} />}
              </div>
              <div
                className={`max-w-[75%] rounded-2xl px-4 py-2.5 text-sm ${
                  message.role === "user"
                    ? "bg-primary-600 text-white"
                    : "bg-gray-100 text-gray-800 dark:bg-gray-800 dark:text-gray-200"
                }`}
              >
                {message.text}
              </div>
            </div>
          ))}
          {chatMutation.isPending && (
            <div className="flex gap-3">
              <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-gray-100 dark:bg-gray-800">
                <FiCpu size={14} />
              </div>
              <div className="rounded-2xl bg-gray-100 dark:bg-gray-800 px-4 py-2.5">
                <Spinner size="sm" />
              </div>
            </div>
          )}
        </div>

        <div className="flex flex-wrap gap-2 border-t border-gray-100 dark:border-gray-800 p-3">
          {SUGGESTIONS.map((suggestion) => (
            <button
              key={suggestion}
              onClick={() => sendMessage(suggestion)}
              className="rounded-full border border-gray-200 dark:border-gray-700 px-3 py-1 text-xs text-gray-600 dark:text-gray-300 hover:border-primary-400"
            >
              {suggestion}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-2 border-t border-gray-100 dark:border-gray-800 p-4">
          <input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && sendMessage(input)}
            placeholder="Type your question..."
            className="flex-1 rounded-full border border-gray-200 dark:border-gray-700 bg-transparent px-4 py-2.5 text-sm text-gray-900 dark:text-gray-100 focus:outline-none focus:ring-2 focus:ring-primary-500/40"
          />
          <button
            onClick={() => sendMessage(input)}
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-primary-600 text-white hover:bg-primary-700"
            aria-label="Send message"
          >
            <FiSend size={16} />
          </button>
        </div>
      </Card>
    </div>
  );
}
