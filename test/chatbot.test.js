"use strict";

const assert = require("node:assert/strict");
const test = require("node:test");
const chatbot = require("../chatbot.js");

test("matches greetings without matching a larger word", () => {
  assert.match(chatbot.getResponse("HI!"), /hello|hi there|hey/i);
  assert.match(chatbot.getResponse("high hopes"), /not sure|don't have a rule|don't know/i);
});

test("cycles greeting responses across different greeting words", () => {
  const first = chatbot.getResponse("hi");
  const second = chatbot.getResponse("hello");
  assert.notEqual(first, second);
});

test("recognizes polite goodbye phrases regardless of case", () => {
  assert.match(chatbot.getResponse("BYE for now"), /goodbye|take care|see you/i);
  assert.match(chatbot.getResponse("I need to EXIT"), /goodbye|take care|see you/i);
});

test("returns a polite request for detail for unknown or blank messages", () => {
  assert.match(chatbot.getResponse("Can you explain quantum gardening?"), /detail|rephras|more about|not sure/i);
  assert.match(chatbot.getResponse("   "), /type a message/i);
});

test("recognizes common questions and thanks", () => {
  assert.match(chatbot.getResponse("WHAT CAN YOU DO?"), /rule-based|common questions|handful/i);
  assert.match(chatbot.getResponse("Thank you!"), /welcome|pleasure/i);
});

test("introduces the chatbot by its AKI's bot name", () => {
  assert.match(chatbot.getResponse("What is your name?"), /AKI's bot/i);
});

test("remembers the recent GenAI topic for follow-up questions", () => {
  chatbot.clearMemory();
  assert.match(chatbot.getResponse("What is RAG?"), /retrieves|retrieval/i);
  assert.match(chatbot.getResponse("Explain it"), /retriev|document|generation/i);
  assert.equal(chatbot.getHistory().length, 4);
});

test("tolerates misspellings of trained GenAI terms", () => {
  chatbot.clearMemory();
  assert.match(chatbot.getResponse("What is a hallucinaton"), /hallucination|confident|incorrect/i);
  assert.match(chatbot.getResponse("Explain embeddigs"), /embeddings|vector/i);
});

test("answers key Generative AI questions", () => {
  chatbot.clearMemory();
  assert.match(chatbot.getResponse("What is generative AI?"), /generative ai|genai|creates? new/i);
  assert.match(chatbot.getResponse("What is the difference between AI and ML?"), /artificial intelligence|machine learning/i);
  assert.match(chatbot.getResponse("Give me examples of generative AI"), /text|images|code|applications/i);
});
