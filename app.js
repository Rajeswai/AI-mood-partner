let recognition;
let isListening = false;

const chatBox = document.getElementById("chat-box");
const userInput = document.getElementById("userInput");
const sendBtn = document.getElementById("sendBtn");
const voiceBtn = document.getElementById("voiceBtn");

/* ----------------- SPEECH SETUP ----------------- */
if ("webkitSpeechRecognition" in window) {
    recognition = new webkitSpeechRecognition();
    recognition.lang = "en-US";
    recognition.interimResults = false;
    recognition.continuous = false;

    recognition.onresult = (e) => {
        userInput.value = e.results[0][0].transcript;
        sendMessage();
    };

    recognition.onend = () => {
        isListening = false;
        updateVoiceBtn();
    };
}

/* ----------------- EVENTS ----------------- */
sendBtn.addEventListener("click", sendMessage);

voiceBtn.addEventListener("click", () => {
    if (!recognition) return alert("Voice not supported");
    if (isListening) recognition.stop();
    else recognition.start();
    isListening = !isListening;
    updateVoiceBtn();
});

userInput.addEventListener("keypress", (e) => {
    if (e.key === "Enter") sendMessage();
});

/* ----------------- FUNCTIONS ----------------- */

function updateVoiceBtn() {
    voiceBtn.textContent = isListening ? "🛑 Stop" : "🎤 Voice";
}

async function sendMessage() {
    const text = userInput.value.trim();
    if (!text) return;

    addMessage("You", text);
    userInput.value = "";

    try {
        const res = await fetch("/guess", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ text })
        });

        const data = await res.json();
        addMessage("Ayla", data.response, data);
        speak(data.response);

    } catch (err) {
        addMessage("Ayla", "⚠️ Server error. Please try again.");
    }
}

function addMessage(sender, message, data = null) {
    const div = document.createElement("div");
    div.className = "message";

    if (sender === "Ayla") {
        div.innerHTML = `
        <div class="ayla-message">
            <b>Ayla:</b> ${message}
            ${data?.relationship_detected ? `<div class="relationship-info">👤 ${data.relationship_detected}</div>` : ""}
        </div>`;
    } else {
        div.innerHTML = `<p><b>You:</b> ${message}</p>`;
    }

    chatBox.appendChild(div);
    chatBox.scrollTop = chatBox.scrollHeight;
}

function speak(text) {
    speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(text);
    u.rate = 1;
    u.pitch = 1.1;
    speechSynthesis.speak(u);
}

/* ----------------- WELCOME MESSAGE ----------------- */
window.onload = () => {
    setTimeout(() => {
        addMessage(
            "Ayla",
            "Hello! 😊 Think about someone in your life and start talking. I’ll understand who you mean and how you feel."
        );
        speak("Hello! Think about someone in your life and start talking.");
    }, 500);
};
