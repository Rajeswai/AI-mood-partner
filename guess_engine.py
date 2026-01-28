conversation = {
    "step": 0,
    "text": ""
}

def analyze_text(user_input):
    global conversation
    text = user_input.lower()
    conversation["text"] += " " + text

    # STEP 0 – Start gently
    if conversation["step"] == 0:
        conversation["step"] = 1
        return {
            "response": (
                "I’m listening 😊\n"
                "Think about **one person** in your life and describe your recent experience with them."
            )
        }

    # STEP 1 – Context clarification
    if conversation["step"] == 1:
        conversation["step"] = 2
        return {
            "response": (
                "Thanks for sharing 💭\n"
                "Is this situation mostly related to **work, home, studies, or personal life**?"
            )
        }

    # STEP 2 – Emotion probing
    if conversation["step"] == 2:
        conversation["step"] = 3
        return {
            "response": (
                "I see.\n"
                "How do you usually feel because of this person? "
                "(for example: happy, stressed, angry, sad, confused)"
            )
        }

    # STEP 3 – FINAL ANALYSIS
    if conversation["step"] == 3:
        full_text = conversation["text"]

        # 🔍 Guess person
        if any(word in full_text for word in ["work", "office", "job"]):
            person = "boss"
        elif any(word in full_text for word in ["home", "family"]):
            person = "family member"
        elif any(word in full_text for word in ["study", "college"]):
            person = "teacher or mentor"
        else:
            person = "friend"

        # 🎭 Emotion scoring
        happy = sum(full_text.count(word) for word in ["happy", "good", "support"]) * 25
        angry = sum(full_text.count(word) for word in ["angry", "stress", "pressure", "rude"]) * 25
        sad = max(0, 100 - (happy + angry))  # prevent negative value

        conversation["step"] = 4  # lock the conversation

        return {
            "response": (
                f"I think you are talking about your **{person}**.\n\n"
                f"😊 Happy: {happy}%\n"
                f"😔 Sad: {sad}%\n"
                f"😠 Angry: {angry}%\n\n"
                "Does this feel accurate?"
            )
        }

    # Default fallback
    return {"response": "Tell me more 😊"}
