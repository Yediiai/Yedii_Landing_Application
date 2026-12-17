"use client";

import React from "react";
import { Plus, Loader2, ChevronLeft, ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";
import { cleanSnippet } from "./playground-shims";

export interface ConversationItem {
  id: string;
  title: string;
  timestamp?: string;
  date?: string;
}

interface PlaygroundChatHistoryProps {
  isOpen: boolean;
  onClose: () => void;
  conversations: ConversationItem[];
  selectedConversationId: string | null;
  onSelectConversation: (id: string) => void;
  onNewConversation: () => void;
  isLoadingHistory?: boolean;
  isLoadingConversations?: boolean;
  currentPage?: number;
  totalPages?: number;
  totalConversations?: number;
  pageSize?: number;
  onPageChange?: (page: number) => void;
  docked?: boolean;
  className?: string;
}

export function PlaygroundChatHistory({
  isOpen,
  onClose,
  conversations,
  selectedConversationId,
  onSelectConversation,
  onNewConversation,
  isLoadingHistory,
  isLoadingConversations = false,
  currentPage = 1,
  totalPages = 1,
  totalConversations,
  pageSize = 15,
  onPageChange,
  docked = false,
  className,
}: PlaygroundChatHistoryProps) {
  if (!docked && !isOpen) return null;

  const hasConversations = conversations && conversations.length > 0;
  const totalCount = totalConversations ?? conversations.length;
  const showPagination = Boolean(onPageChange) && (totalPages > 1 || currentPage > 1);
  const startItem = totalCount === 0 ? 0 : (currentPage - 1) * pageSize + 1;
  const endItem = Math.min(currentPage * pageSize, totalCount);

  return (
    <aside
      style={{
        boxShadow:
          "0px 8px 24px 0px rgba(16, 24, 40, 0.04), 0px 1px 3px 0px rgba(16, 24, 40, 0.05)",
      }}
      className={cn(
        "rounded-[14px] border-[0.8px] border-[#E4E5E8] bg-white flex flex-col shrink-0 overflow-hidden select-none",
        docked
          ? "hidden lg:flex w-[220px] xl:w-[248px] h-full"
          : "w-[min(264px,calc(100vw-24px))] h-[316px] max-h-[75vh] z-30",
        className
      )}
    >
      {/* Header */}
      <div className="w-full h-[47.8px] px-[13px] pt-[11px] pb-[10px] pr-[10px] flex items-center justify-between border-b-[0.8px] border-[#EAEAEC] shrink-0 bg-white">
        <h3 className="text-[14px] font-semibold text-[#17181C] tracking-[-0.17px] leading-none">
          Chat history
        </h3>
        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={onNewConversation}
            title="New conversation"
            aria-label="New conversation"
            className="h-[26px] px-2 rounded-[7px] border-[0.8px] border-[#E4E5E8] bg-white flex items-center gap-1 hover:bg-[#F2F3F6] transition-colors cursor-pointer text-[#17181C] text-[12px] font-medium"
          >
            <Plus className="h-3.5 w-3.5 stroke-[2.2]" />
            <span>New</span>
          </button>
          {!docked && (
            <button
              type="button"
              onClick={onClose}
              aria-label="Close chat history"
              className="h-[26px] w-[26px] rounded-[7px] border-[0.8px] border-[#E4E5E8] bg-white flex items-center justify-center hover:bg-[#F2F3F6] transition-colors cursor-pointer"
            >
              <svg
                width="12"
                height="12"
                viewBox="0 0 12 12"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M9 3L3 9M3 3L9 9"
                  stroke="#9AA0A8"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </button>
          )}
        </div>
      </div>

      {/* Wrap Container */}
      <div className="w-full p-[6px] pb-[10px] gap-[4px] flex flex-col flex-1 min-h-0 overflow-y-auto scrollbar-hide">
        {(isLoadingConversations || (isLoadingHistory && !hasConversations)) ? (
          <div className="flex flex-col gap-1 w-full animate-pulse">
            {Array.from({ length: 8 }).map((_, i) => (
              <div key={i} className="w-full h-[31px] px-[9px] flex items-center justify-between gap-2">
                <div className="h-3.5 flex-1 rounded bg-[#F2F3F6]" />
                <div className="h-3 w-10 rounded bg-[#F2F3F6] shrink-0" />
              </div>
            ))}
          </div>
        ) : hasConversations ? (
          <div className="flex flex-col gap-1 w-full">
            {/* List of Conversations */}
            <div className="flex flex-col gap-[3px] w-full">
              {conversations.map((conv) => {
                const isSelected = conv.id === selectedConversationId;
                return (
                  <button
                    key={conv.id}
                    type="button"
                    onClick={() => onSelectConversation(conv.id)}
                    style={
                      isSelected
                        ? { boxShadow: "2px 0px 0px 0px #141C2E inset" }
                        : undefined
                    }
                    className={cn(
                      "w-full h-[31px] min-h-[31px] rounded-[7px] px-[9px] gap-[8px] flex items-center justify-between text-left transition-colors cursor-pointer group shrink-0",
                      isSelected
                        ? "bg-[#EEF0F3]"
                        : "hover:bg-[#F9FAFB] bg-transparent"
                    )}
                  >
                    {/* Title */}
                    <span
                      className={cn(
                        "text-[13.5px] leading-none tracking-[0px] truncate flex-1 min-w-0",
                        isSelected
                          ? "font-semibold text-[#141C2E]"
                          : "font-medium text-[#5A6070] group-hover:text-[#141C2E]"
                      )}
                      title={cleanSnippet(conv.title)}
                    >
                      {cleanSnippet(conv.title)}
                    </span>

                    {/* Timestamp or Loading Spinner */}
                    {isSelected && isLoadingHistory ? (
                      <Loader2 className="h-3 w-3 animate-spin text-[#141C2E] shrink-0 ml-1" />
                    ) : (
                      <span
                        className={cn(
                          "text-[12px] leading-none tracking-[0px] text-right shrink-0 ml-1",
                          isSelected
                            ? "font-semibold text-[#9AA0A8]"
                            : "font-normal text-[#9AA0A8]"
                        )}
                      >
                        {conv.timestamp || "Just now"}
                      </span>
                    )}
                  </button>
                );
              })}
            </div>
          </div>
        ) : (
          /* Empty State */
          <div className="flex flex-col items-center px-2 pt-4 space-y-3 text-center">
            <button
              type="button"
              onClick={onNewConversation}
              className="w-full h-[31px] rounded-[7px] border-[0.8px] border-[#E4E5E8] bg-white hover:bg-[#F9FAFB] active:bg-[#F2F3F6] px-[10px] flex items-center justify-center gap-[8px] transition-colors cursor-pointer shadow-none"
            >
              <Plus className="h-3.5 w-3.5 text-[#2A2E36] stroke-[2.2]" />
              <span className="text-[13.5px] font-medium text-[#2A2E36] leading-none tracking-[0px]">
                New conversation
              </span>
            </button>

            <p className="text-[13px] font-normal leading-[19.5px] text-[#9AA0A8] tracking-[0px]">
              No conversations yet — ask your agent something to start one.
            </p>
          </div>
        )}
      </div>

      {/* Pagination Footer */}
      {showPagination && (
        <div className="w-full min-h-[42px] px-[10px] py-[7px] border-t-[0.8px] border-[#EAEAEC] bg-white flex items-center justify-between gap-2 shrink-0">
          <span
            className="text-[11.5px] font-medium text-[#6B7280] tabular-nums truncate"
            title={`Page ${currentPage} of ${totalPages}`}
          >
            {startItem}–{endItem} of {totalCount}
          </span>
          <div className="flex items-center gap-1 shrink-0">
            <button
              type="button"
              disabled={currentPage <= 1 || isLoadingConversations}
              onClick={() => onPageChange?.(Math.max(1, currentPage - 1))}
              aria-label="Previous page"
              title="Previous page"
              className="w-[26px] h-[26px] rounded-[7px] border-[0.8px] border-[#E4E5E8] bg-white hover:bg-[#F2F3F6] flex items-center justify-center text-[#4A5058] disabled:opacity-40 disabled:cursor-not-allowed transition-colors cursor-pointer"
            >
              <ChevronLeft className="w-3.5 h-3.5" />
            </button>
            <span className="text-[11.5px] font-semibold text-[#141C2E] px-1 tabular-nums">
              {currentPage}/{totalPages}
            </span>
            <button
              type="button"
              disabled={currentPage >= totalPages || isLoadingConversations}
              onClick={() => onPageChange?.(Math.min(totalPages, currentPage + 1))}
              aria-label="Next page"
              title="Next page"
              className="w-[26px] h-[26px] rounded-[7px] border-[0.8px] border-[#E4E5E8] bg-white hover:bg-[#F2F3F6] flex items-center justify-center text-[#4A5058] disabled:opacity-40 disabled:cursor-not-allowed transition-colors cursor-pointer"
            >
              <ChevronRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      )}
    </aside>
  );
}
