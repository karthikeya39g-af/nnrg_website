from collections import defaultdict
from typing import List


class ConversationMemory:
    """
    Stores chat history for each session.
    """

    def __init__(self):
        self.memory = defaultdict(list)

    def add(self, session_id: str, role: str, message: str):
        self.memory[session_id].append(
            {
                "role": role,
                "content": message,
            }
        )

        # Keep only the last 10 messages
        self.memory[session_id] = self.memory[session_id][-10:]

    def get(self, session_id: str) -> List[dict]:
        return self.memory.get(session_id, [])

    def clear(self, session_id: str):
        self.memory.pop(session_id, None)


conversation_memory = ConversationMemory()