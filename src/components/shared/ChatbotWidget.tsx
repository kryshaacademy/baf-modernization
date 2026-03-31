"use client";

import { useState, useRef, useEffect } from "react";
import Link from "next/link";
import { MessageCircle, X, Send, Globe } from "lucide-react";
import { cn } from "@/lib/utils";

interface ChatMessage {
  id: string;
  sender: "user" | "bot";
  text: string;
  timestamp: Date;
  actions?: { label: string; href: string }[];
}

const quickActions = [
  { label: "Membership", query: "How do I become a member?" },
  { label: "KAOMA", query: "What is KAOMA?" },
  { label: "Events", query: "Upcoming events" },
  { label: "Training", query: "Training programs" },
  { label: "Contact", query: "Contact support" },
];

function getBotResponse(query: string): { text: string; actions?: { label: string; href: string }[] } {
  const q = query.toLowerCase();

  if (q.includes("member") && (q.includes("how") || q.includes("join") || q.includes("become"))) {
    return {
      text: "You can join BAF by following these steps:\n1. Visit the Membership page\n2. Use the fee calculator\n3. Fill the application form\n4. Pay the fees online\n\nWould you like to start your application?",
      actions: [
        { label: "Apply for Membership", href: "/membership/new" },
        { label: "View Fee Details", href: "/membership/renewals" },
      ],
    };
  }

  if (q.includes("renew") && q.includes("member")) {
    return {
      text: "You can renew your membership online through the renewals page. If you're already logged in, you can also renew from your dashboard.",
      actions: [
        { label: "Renew Membership", href: "/membership/renewals" },
        { label: "Member Login", href: "/login" },
      ],
    };
  }

  if (q.includes("kaoma") || q.includes("apartment ownership") || q.includes("management act")) {
    return {
      text: "KAOMA stands for the Karnataka Apartment Ownership and Management Act 2024. It's a landmark legislation for apartment governance in Karnataka. BAF has been actively involved in its development and implementation.",
      actions: [
        { label: "KAOMA Overview", href: "/kaoma/overview" },
        { label: "View Documents", href: "/kaoma/documents" },
        { label: "See Timeline", href: "/kaoma/timeline" },
      ],
    };
  }

  if (q.includes("event") || q.includes("workshop") || q.includes("seminar")) {
    return {
      text: "BAF organizes 100+ events annually including workshops, seminars, cluster meetings, and conferences. Check our events page for upcoming activities!",
      actions: [
        { label: "View Events", href: "/events" },
        { label: "Event Calendar", href: "/events" },
      ],
    };
  }

  if (q.includes("training") || q.includes("course") || q.includes("iimb") || q.includes("governance")) {
    return {
      text: "BAF offers several training programs in partnership with IIM Bangalore and other institutions. Programs cover governance, fire safety, electrical safety, and RWA management.",
      actions: [
        { label: "Browse Training", href: "/training" },
        { label: "IIMB Program", href: "/training/iimb-governance" },
      ],
    };
  }

  if (q.includes("fire") && q.includes("safe")) {
    return {
      text: "BAF provides fire safety resources, training workshops, and compliance checklists for apartment complexes. Our Fire Safety Workshop is one of our most popular training programs.",
      actions: [
        { label: "Fire Safety Resources", href: "/resources/electricity-fire-renewables" },
        { label: "Training Program", href: "/training/fire-safety" },
      ],
    };
  }

  if (q.includes("water") || q.includes("bwssb")) {
    return {
      text: "BAF has extensive water management resources and partnerships with BWSSB for rainwater harvesting and water conservation in apartments.",
      actions: [
        { label: "Water Resources", href: "/resources/water-management" },
        { label: "Latest News", href: "/news" },
      ],
    };
  }

  if (q.includes("contact") || q.includes("support") || q.includes("help") || q.includes("phone") || q.includes("email")) {
    return {
      text: "You can reach BAF through:\n📧 info@baf.org.in\n📞 +91 99003 95000\n🕘 Mon-Fri: 9 AM - 6 PM\n\nOr visit our contact page to send a message.",
      actions: [
        { label: "Contact Page", href: "/contact" },
        { label: "Submit Query", href: "/contact" },
        { label: "FAQs", href: "/faq" },
      ],
    };
  }

  if (q.includes("parihara") || q.includes("consult") || q.includes("expert")) {
    return {
      text: "Parihara is BAF's expert consultation program offering legal, financial, technical, and governance advice for apartment communities.",
      actions: [{ label: "Learn About Parihara", href: "/programs/parihara" }],
    };
  }

  if (q.includes("cluster") || q.includes("ward")) {
    return {
      text: "BAF organizes its members into 12 clusters across Bangalore for better coordination. Each cluster has a President and Secretary who coordinate local activities.",
      actions: [
        { label: "View Clusters", href: "/about/cluster-council" },
        { label: "Know Your Secretary", href: "/programs/kycs" },
      ],
    };
  }

  if (q.includes("app") || q.includes("mobile") || q.includes("download")) {
    return {
      text: "BAF Connect is our mobile app offering instant notifications, event management, member directory, and more — right on your phone!",
      actions: [{ label: "BAF Connect App", href: "/app" }],
    };
  }

  if (q.includes("faq") || q.includes("question")) {
    return {
      text: "We have a comprehensive FAQ section covering membership, programs, KAOMA, training, and more.",
      actions: [{ label: "View FAQs", href: "/faq" }],
    };
  }

  if (q.includes("login") || q.includes("dashboard") || q.includes("sign in")) {
    return {
      text: "You can log in to access your member dashboard with membership status, documents, training progress, and more.",
      actions: [{ label: "Member Login", href: "/login" }],
    };
  }

  // Kannada greetings
  if (q.includes("ನಮಸ್ಕಾರ") || q.includes("ಹೇಗಿದ್ದೀರ")) {
    return {
      text: "ನಮಸ್ಕಾರ! ನಾನು BAF ಸಹಾಯಕ. ನಾನು ನಿಮಗೆ ಹೇಗೆ ಸಹಾಯ ಮಾಡಬಹುದು? (Hello! I'm BAF Assistant. How can I help you?)",
      actions: [
        { label: "Membership", href: "/membership/new" },
        { label: "Contact", href: "/contact" },
      ],
    };
  }

  if (q.includes("hello") || q.includes("hi") || q.includes("hey")) {
    return {
      text: "Hello! I can help you with membership, events, training programs, KAOMA information, and more. What would you like to know?",
    };
  }

  if (q.includes("thank")) {
    return {
      text: "You're welcome! Is there anything else I can help you with?",
    };
  }

  // Default fallback
  return {
    text: "I'm not sure I understand. I can help you with:\n• Membership information\n• Events & workshops\n• Training programs\n• KAOMA resources\n• Contact & support\n\nPlease try a different question, or visit our FAQ page.",
    actions: [
      { label: "FAQs", href: "/faq" },
      { label: "Contact Us", href: "/contact" },
      { label: "Sitemap", href: "/sitemap" },
    ],
  };
}

export function ChatbotWidget() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [input, setInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isTyping]);

  useEffect(() => {
    if (isOpen && messages.length === 0) {
      setMessages([
        {
          id: "welcome",
          sender: "bot",
          text: "Hi! I'm BAF Assistant. How can I help you today?",
          timestamp: new Date(),
          actions: [
            { label: "Membership", href: "/membership/new" },
            { label: "Events", href: "/events" },
            { label: "KAOMA", href: "/kaoma" },
          ],
        },
      ]);
    }
    if (isOpen) {
      inputRef.current?.focus();
    }
  }, [isOpen, messages.length]);

  const sendMessage = (text: string) => {
    if (!text.trim()) return;

    const userMsg: ChatMessage = {
      id: `user-${Date.now()}`,
      sender: "user",
      text: text.trim(),
      timestamp: new Date(),
    };

    setMessages((prev) => [...prev, userMsg]);
    setInput("");
    setIsTyping(true);

    setTimeout(() => {
      const response = getBotResponse(text);
      const botMsg: ChatMessage = {
        id: `bot-${Date.now()}`,
        sender: "bot",
        text: response.text,
        timestamp: new Date(),
        actions: response.actions,
      };
      setMessages((prev) => [...prev, botMsg]);
      setIsTyping(false);
    }, 600 + Math.random() * 400);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    sendMessage(input);
  };

  return (
    <>
      {/* Chat Window */}
      {isOpen && (
        <div className="fixed bottom-20 right-4 z-50 w-[360px] max-w-[calc(100vw-2rem)] overflow-hidden rounded-2xl border bg-white shadow-chatbot sm:right-6">
          {/* Header */}
          <div className="flex items-center justify-between bg-navy px-4 py-3 text-white">
            <div className="flex items-center gap-2">
              <div className="flex h-8 w-8 items-center justify-center rounded-full bg-teal text-xs font-bold">
                BAF
              </div>
              <div>
                <p className="text-sm font-semibold">BAF Assistant</p>
                <p className="text-[10px] text-white/60">Online • Quick replies</p>
              </div>
            </div>
            <button
              onClick={() => setIsOpen(false)}
              className="rounded-full p-1 hover:bg-white/10"
              aria-label="Close chat"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          {/* Messages */}
          <div className="h-80 overflow-y-auto p-4 space-y-3">
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={cn(
                  "flex",
                  msg.sender === "user" ? "justify-end" : "justify-start"
                )}
              >
                <div
                  className={cn(
                    "max-w-[85%] rounded-2xl px-4 py-2.5 text-sm",
                    msg.sender === "user"
                      ? "bg-teal text-white rounded-br-sm"
                      : "bg-gray-100 text-gray-800 rounded-bl-sm"
                  )}
                >
                  <p className="whitespace-pre-line">{msg.text}</p>
                  {msg.actions && msg.actions.length > 0 && (
                    <div className="mt-2 flex flex-wrap gap-1.5">
                      {msg.actions.map((action) => (
                        <Link
                          key={action.href}
                          href={action.href}
                          className="inline-block rounded-full bg-white/90 px-3 py-1 text-xs font-medium text-navy shadow-sm hover:bg-white transition-colors"
                          onClick={() => setIsOpen(false)}
                        >
                          {action.label}
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            ))}
            {isTyping && (
              <div className="flex justify-start">
                <div className="rounded-2xl rounded-bl-sm bg-gray-100 px-4 py-3">
                  <div className="flex gap-1">
                    <span className="h-2 w-2 animate-bounce rounded-full bg-gray-400 [animation-delay:0ms]" />
                    <span className="h-2 w-2 animate-bounce rounded-full bg-gray-400 [animation-delay:150ms]" />
                    <span className="h-2 w-2 animate-bounce rounded-full bg-gray-400 [animation-delay:300ms]" />
                  </div>
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Quick Actions */}
          {messages.length <= 1 && (
            <div className="border-t px-4 py-2">
              <div className="flex gap-1.5 overflow-x-auto pb-1">
                {quickActions.map((action) => (
                  <button
                    key={action.label}
                    onClick={() => sendMessage(action.query)}
                    className="shrink-0 rounded-full bg-gray-100 px-3 py-1.5 text-xs font-medium text-gray-700 hover:bg-teal hover:text-white transition-colors"
                  >
                    {action.label}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Input */}
          <form
            onSubmit={handleSubmit}
            className="flex items-center gap-2 border-t px-3 py-2.5"
          >
            <input
              ref={inputRef}
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Type your question..."
              className="flex-1 bg-transparent text-sm outline-none placeholder:text-muted-foreground"
              aria-label="Chat message"
            />
            <button
              type="submit"
              disabled={!input.trim()}
              className="flex h-8 w-8 items-center justify-center rounded-full bg-teal text-white hover:bg-teal-dark disabled:opacity-40 transition-colors"
              aria-label="Send message"
            >
              <Send className="h-4 w-4" />
            </button>
          </form>
        </div>
      )}

      {/* Floating Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className={cn(
          "fixed bottom-4 right-4 z-50 flex h-14 w-14 items-center justify-center rounded-full shadow-chatbot transition-all duration-200 hover:scale-105 sm:right-6",
          isOpen
            ? "bg-gray-600 text-white"
            : "bg-teal text-white"
        )}
        aria-label={isOpen ? "Close chat" : "Open chat assistant"}
      >
        {isOpen ? (
          <X className="h-6 w-6" />
        ) : (
          <>
            <MessageCircle className="h-6 w-6" />
            <span className="absolute -right-1 -top-1 flex h-5 w-5 items-center justify-center rounded-full bg-red-500 text-[10px] font-bold">
              1
            </span>
          </>
        )}
      </button>
    </>
  );
}
