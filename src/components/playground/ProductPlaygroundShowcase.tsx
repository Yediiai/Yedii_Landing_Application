"use client";

import React, { useState, useCallback } from "react";
import { PlaygroundAgentChat, type MessageItem } from "./PlaygroundAgentChat";
import { PlaygroundChatHistory, type ConversationItem } from "./PlaygroundChatHistory";

const SAMPLE_CONVERSATIONS: Record<string, { item: ConversationItem; messages: MessageItem[] }> = {
  "conv-1": {
    item: {
      id: "conv-1",
      title: "How do I train a Yedii AI agent on my docs?",
      timestamp: "2m ago",
    },
    messages: [
      {
        id: "u-1",
        sender: "user",
        content: "How do I train a Yedii AI agent on my docs?",
      },
      {
        id: "b-1",
        sender: "bot",
        content:
          "To train a Yedii AI agent:\n1. Open Agent Memory and paste your website URL or sitemap to crawl pages.\n2. Upload PDFs, manuals, or help center docs for hybrid RAG indexing.\n3. Test citations in Playground and deploy the widget in one line.",
        latency: "0.9s",
        sources: ["yedii.com/docs/knowledge-base", "yedii.com/docs/quickstart"],
        runDone: true,
        runSummary: "Thought for 0.9s · 2 sources",
      },
    ],
  },
  "conv-2": {
    item: {
      id: "conv-2",
      title: "Compare refund policy replies across models",
      timestamp: "1h ago",
    },
    messages: [
      {
        id: "u-2",
        sender: "user",
        content: "Explain our 30-day enterprise refund policy politely.",
      },
      {
        id: "b-2",
        sender: "bot",
        isCompare: true,
        model1Content:
          "We offer a full 30-day refund on all annual enterprise plans if Yedii doesn't meet your SLA targets. Share your workspace ID and our billing team will process it within 2 business days.",
        model2Content:
          "Every Yedii plan includes a 30-day satisfaction guarantee. You can request a full refund directly from Billing Settings or by replying with your invoice number.",
        model1Latency: "0.8s",
        model2Latency: "1.1s",
        content: "",
        runDone: true,
      },
    ],
  },
  "conv-3": {
    item: {
      id: "conv-3",
      title: "Zero data retention & PII masking check",
      timestamp: "Yesterday",
    },
    messages: [
      {
        id: "u-3",
        sender: "user",
        content: "Do you train LLM weights on customer support tickets?",
      },
      {
        id: "b-3",
        sender: "bot",
        content:
          "Never. Yedii enforces Zero Data Retention agreements with model providers and automatically masks PII (emails, phone numbers, card tokens) before inference.",
        latency: "0.7s",
        sources: ["yedii.com/security/zdr"],
        runDone: true,
        runSummary: "Thought for 0.7s · 1 source",
      },
    ],
  },
  "conv-4": {
    item: {
      id: "conv-4",
      title: "WhatsApp & Slack webhook escalation setup",
      timestamp: "2d ago",
    },
    messages: [
      {
        id: "u-4",
        sender: "user",
        content: "Can I escalate angry customers to Slack automatically?",
      },
      {
        id: "b-4",
        sender: "bot",
        content:
          "Yes. Enable Sentiment Escalation in Agent Settings and connect your Slack webhook URL. Conversations dropping below your sentiment threshold route straight to your support channel with full transcript context.",
        latency: "1.0s",
        sources: ["yedii.com/docs/webhooks"],
        runDone: true,
        runSummary: "Thought for 1.0s · 1 source",
      },
    ],
  },
};

const SUGGESTED_QUESTIONS = [
  "How do I train a Yedii AI agent on my docs?",
  "Can I connect Yedii to WhatsApp & Slack?",
  "What is your enterprise security policy?",
];

function buildSimulatedReply(prompt: string, modelName: string, temperature: number): string {
  const q = prompt.toLowerCase();
  const toneNote =
    temperature >= 0.6
      ? " (creative & conversational tone)"
      : temperature <= 0.25
      ? " (strictly grounded, deterministic)"
      : " (balanced precision)";

  if (q.includes("train") || q.includes("docs") || q.includes("yedii")) {
    return `[${modelName}${toneNote}]\n\nTo train a Yedii AI agent, add your website sitemap or upload PDFs in Agent Memory. Yedii indexes chunks automatically and cites exact sources in every reply.`;
  }
  if (q.includes("whatsapp") || q.includes("slack")) {
    return `[${modelName}${toneNote}]\n\nYes — Yedii supports native WhatsApp Business API and Slack channels. Connect your credentials under Deploy -> Channels and human handoff rules sync automatically.`;
  }
  if (q.includes("security") || q.includes("privacy") || q.includes("soc")) {
    return `[${modelName}${toneNote}]\n\nYedii uses SOC 2 Type II controls, tenant-isolated vector indices, automatic PII redaction, and Zero Data Retention so your support data is never used for model training.`;
  }
  return `[${modelName}${toneNote}]\n\nGrounded response for "${prompt}": Yedii retrieves the top matching knowledge chunks via hybrid vector + BM25 search and streams a cited answer in under 1 second.`;
}

export function ProductPlaygroundShowcase() {
  const [selectedConversationId, setSelectedConversationId] = useState<string | null>("conv-1");
  const [messages, setMessages] = useState<MessageItem[]>(SAMPLE_CONVERSATIONS["conv-1"].messages);
  const [isTyping, setIsTyping] = useState(false);
  const [selectedModel, setSelectedModel] = useState("openai-gpt-4o");
  const [isHistoryOpen, setIsHistoryOpen] = useState(false);

  const conversations: ConversationItem[] = Object.values(SAMPLE_CONVERSATIONS).map((c) => c.item);

  const handleNewConversation = useCallback(() => {
    setSelectedConversationId(null);
    setMessages([]);
    setIsTyping(false);
  }, []);

  const handleSelectConversation = useCallback((id: string) => {
    const found = SAMPLE_CONVERSATIONS[id];
    if (found) {
      setSelectedConversationId(id);
      setMessages(found.messages);
      setIsTyping(false);
    }
  }, []);

  const handleSendMessage = useCallback(
    (
      message: string,
      isCompare?: boolean,
      m1?: string,
      m2?: string,
      temperature = 0.2
    ) => {
      if (!message.trim()) return;
      const userId = `u-${Date.now()}`;
      const botId = `b-${Date.now()}`;

      setMessages((prev) => [
        ...prev,
        { id: userId, sender: "user", content: message },
      ]);
      setIsTyping(true);

      setTimeout(() => {
        setIsTyping(false);
        if (isCompare) {
          setMessages((prev) => [
            ...prev,
            {
              id: botId,
              sender: "bot",
              isCompare: true,
              content: "",
              model1Content: buildSimulatedReply(message, m1 || "GPT-4o", temperature),
              model2Content: buildSimulatedReply(message, m2 || "Gemini 2.5 Pro", temperature),
              model1Latency: "0.8s",
              model2Latency: "1.1s",
              runDone: true,
            },
          ]);
        } else {
          setMessages((prev) => [
            ...prev,
            {
              id: botId,
              sender: "bot",
              content: buildSimulatedReply(message, selectedModel, temperature),
              latency: "0.9s",
              sources: ["yedii.com/docs/knowledge-base", "yedii.com/docs/agents"],
              runDone: true,
              runSummary: "Thought for 0.9s · 2 sources",
            },
          ]);
        }
      }, 650);
    },
    [selectedModel]
  );

  return (
    <div className="w-full rounded-none border border-[#EAEAEC] bg-white shadow-sm overflow-hidden text-[#17181C] flex flex-col">
      {/* Main Split: Real Yedii PlaygroundAgentChat + Real Docked PlaygroundChatHistory */}
      <div className="builder-preview-scope flex flex-col lg:flex-row gap-3 sm:gap-4 p-3 sm:p-4 bg-[#F9FAFB] h-[620px] lg:h-[640px] overflow-hidden relative">
        <div className="flex-1 min-w-0 h-full">
          <PlaygroundAgentChat
            agentId="yedii-showcase"
            agentName="Yedii AI"
            messages={messages}
            isTyping={isTyping}
            onSendMessage={handleSendMessage}
            selectedModel={selectedModel}
            onSelectModel={setSelectedModel}
            suggestedQuestions={SUGGESTED_QUESTIONS}
            isHistoryOpen={isHistoryOpen}
            onToggleHistory={() => setIsHistoryOpen((prev) => !prev)}
            onNewConversation={handleNewConversation}
          />
        </div>

        {/* Desktop Docked Right Sidebar: + New & Chat History */}
        <PlaygroundChatHistory
          docked
          isOpen={true}
          onClose={() => setIsHistoryOpen(false)}
          conversations={conversations}
          selectedConversationId={selectedConversationId}
          onSelectConversation={handleSelectConversation}
          onNewConversation={handleNewConversation}
        />

        {/* Mobile/Tablet Floating History Drawer */}
        <PlaygroundChatHistory
          isOpen={isHistoryOpen}
          onClose={() => setIsHistoryOpen(false)}
          conversations={conversations}
          selectedConversationId={selectedConversationId}
          onSelectConversation={(id) => {
            handleSelectConversation(id);
            setIsHistoryOpen(false);
          }}
          onNewConversation={() => {
            handleNewConversation();
            setIsHistoryOpen(false);
          }}
          className="lg:hidden absolute top-14 right-3"
        />
      </div>
    </div>
  );
}
