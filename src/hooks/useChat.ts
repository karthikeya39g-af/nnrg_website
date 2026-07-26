// src/hooks/useChat.ts

import { useChatContext } from "@/contexts/ChatContext";

/**
 * Application-wide chat hook.
 * Acts as the single public API for chat state.
 */
export const useChat = useChatContext;