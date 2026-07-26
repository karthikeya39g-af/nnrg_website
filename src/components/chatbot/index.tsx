"use client";

import { memo } from "react";

import { ChatProvider } from "@/contexts/ChatContext";

import { ChatButton } from "./ChatButton";
import { ChatWindow } from "./ChatWindow";

function ChatWidgetComponent() {
  return (
    <ChatProvider>
      <ChatButton />
      <ChatWindow />
    </ChatProvider>
  );
}

const ChatWidget = memo(ChatWidgetComponent);

export default ChatWidget;