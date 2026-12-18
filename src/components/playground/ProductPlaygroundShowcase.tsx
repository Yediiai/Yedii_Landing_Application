"use client";

import React, { useState, useCallback } from "react";
import { PlaygroundAgentChat, type MessageItem } from "./PlaygroundAgentChat";

const INITIAL_MESSAGES: MessageItem[] = [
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
];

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
  const [messages, setMessages] = useState<MessageItem[]>(INITIAL_MESSAGES);
  const [isTyping, setIsTyping] = useState(false);
  const [selectedModel, setSelectedModel] = useState("openai-gpt-4o");

  const handleNewConversation = useCallback(() => {
    setMessages([]);
    setIsTyping(false);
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
      {/* Main Playground Chat */}
      <div className="builder-preview-scope flex flex-col p-3 sm:p-4 bg-[#F9FAFB] h-[620px] lg:h-[640px] overflow-hidden relative">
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
            onNewConversation={handleNewConversation}
          />
        </div>
      </div>
    </div>
  );
}
