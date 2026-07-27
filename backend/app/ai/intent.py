import re


class IntentDetector:
    GREETINGS = {
        "hi", "hello", "hey", "hii", "hlo",
        "good morning", "good afternoon",
        "good evening"
    }

    THANKS = {
        "thanks", "thank you", "thx"
    }

    GOODBYES = {
        "bye", "goodbye", "see you",
        "see ya", "take care"
    }

    IDENTITY = {
        "who are you",
        "what are you",
        "introduce yourself"
    }

    @staticmethod
    def detect(message: str) -> tuple[str, str | None]:
        text = re.sub(r"\s+", " ", message.lower().strip())

        if text in IntentDetector.GREETINGS:
            return (
                "greeting",
                "Hello! 👋 I'm the NNRG AI Assistant. How can I help you today?",
            )

        if text in IntentDetector.THANKS:
            return (
                "thanks",
                "You're welcome! 😊 Let me know if you need anything else.",
            )

        if text in IntentDetector.GOODBYES:
            return (
                "goodbye",
                "Goodbye! Have a wonderful day. 👋",
            )

        if text in IntentDetector.IDENTITY:
            return (
                "identity",
                (
                    "I'm the official NNRG AI Assistant. "
                    "I can help you with admissions, departments, placements, "
                    "hostels, transport, library, faculty and other campus information."
                ),
            )

        return ("rag", None)
