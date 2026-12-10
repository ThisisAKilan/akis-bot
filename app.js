(function () {
  "use strict";

  const chatbot = window.RuleBasedChatbot;
  const form = document.getElementById("chat-form");
  const input = document.getElementById("message-input");
  const messageList = document.getElementById("message-list");
  const conversation = document.querySelector(".conversation");

  function addMessage(text, sender) {
    const row = document.createElement("li");
    row.className = `message-row ${sender}`;

    if (sender === "bot") {
      const avatar = document.createElement("span");
      avatar.className = "bot-avatar";
      avatar.setAttribute("aria-hidden", "true");
      avatar.textContent = "AKI";
      row.appendChild(avatar);
    }

    const bubble = document.createElement("div");
    bubble.className = "message-bubble";
    bubble.textContent = text;
    row.appendChild(bubble);
    messageList.appendChild(row);
    conversation.scrollTop = conversation.scrollHeight;
  }

  function sendMessage(message) {
    const cleanMessage = message.trim();
    if (!cleanMessage) {
      input.focus();
      return;
    }

    addMessage(cleanMessage, "user");
    addMessage(chatbot.getResponse(cleanMessage), "bot");
  }

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    sendMessage(input.value);
    input.value = "";
    input.focus();
  });

  document.querySelectorAll(".suggestion").forEach((button) => {
    button.addEventListener("click", () => {
      sendMessage(button.dataset.message || "");
      input.focus();
    });
  });
})();
