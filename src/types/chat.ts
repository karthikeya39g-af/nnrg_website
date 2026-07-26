// src/types/chat.ts

/**
 * Defines who authored a chat message.
 * Using a union type prevents invalid values.
 */
export type MessageRole = "user" | "assistant";

/**
 * Represents a single message in a conversation.
 */
export interface ChatMessage {
  /**
   * Unique identifier.
   */
  id: string;

  /**
   * Sender of the message.
   */
  role: MessageRole;

  /**
   * Plain text content.
   * Markdown rendering can be added later in the UI.
   */
  content: string;

  /**
   * Timestamp when the message was created.
   */
  createdAt: Date;
}