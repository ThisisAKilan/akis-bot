(function (root, factory) {
  const chatbot = factory();

  if (typeof module === "object" && module.exports) {
    module.exports = chatbot;
  }

  if (root) {
    root.RuleBasedChatbot = chatbot;
  }
})(typeof globalThis === "object" ? globalThis : this, function () {
  "use strict";

  const typoVocabulary = [
    "hello", "hi", "hey", "goodbye", "thanks", "appreciate",
    "generative", "artificial", "intelligence", "chatgpt",
    "genai", "large", "language", "model", "models", "llm",
    "prompt", "hallucination", "hallucinations", "fine-tuning",
    "tuning", "retrieval", "augmented", "generation", "rag",
    "embedding", "embeddings", "transformer", "transformers",
    "training", "data", "token", "tokens", "example", "examples",
    "explain", "difference", "between", "what", "is", "are",
    "how", "works", "work", "best", "practices", "image",
    "video", "text", "code", "audio", "ai", "machine", "learning"
  ];

  function levenshtein(a, b) {
    const previous = Array.from({ length: b.length + 1 }, (_, index) => index);
    for (let i = 1; i <= a.length; i += 1) {
      const current = [i];
      for (let j = 1; j <= b.length; j += 1) {
        current[j] = Math.min(
          current[j - 1] + 1,
          previous[j] + 1,
          previous[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1)
        );
      }
      for (let j = 0; j <= b.length; j += 1) previous[j] = current[j];
    }
    return previous[b.length];
  }

  function correctMisspellings(message) {
    const typoAliases = {
      hallucinaton: "hallucination",
      hallucinatoin: "hallucination",
      embeddigs: "embeddings",
      embedings: "embedding",
      generativ: "generative",
      genrative: "generative",
      tranformer: "transformer",
      tranformers: "transformers",
      fineuning: "fine-tuning",
      retrival: "retrieval",
      retriveal: "retrieval"
    };

    return message.replace(/[a-z]+(?:-[a-z]+)?/g, (word) => {
      if (typoAliases[word]) return typoAliases[word];
      if (word.length < 4 || typoVocabulary.includes(word)) return word;

      let closest = word;
      let closestDistance = Number.POSITIVE_INFINITY;
      for (const candidate of typoVocabulary) {
        if (Math.abs(candidate.length - word.length) > 2) continue;
        const distance = levenshtein(word, candidate);
        if (distance < closestDistance) {
          closest = candidate;
          closestDistance = distance;
        }
      }

      const allowedDistance = word.length >= 8 ? 2 : 1;
      return closestDistance <= allowedDistance ? closest : word;
    });
  }

  const rules = [
    {
      intent: "genai_definition",
      pattern: /\b(?:what is|what are|define|meaning of)\b.*\b(?:generative ai|gen ai|genai)\b|\bgenerative artificial intelligence\b/,
      responses: [
        "Generative AI creates new content such as text, images, audio, video, or code by learning patterns from data. Large language models are one common type.",
        "GenAI uses machine-learning models to generate new outputs instead of only classifying or predicting existing data."
      ]
    },
    {
      intent: "ai_vs_ml",
      pattern: /\b(?:difference|difference between|compare)\b.*\b(?:ai|artificial intelligence|ml|machine learning)\b|\b(?:ai|artificial intelligence)\b.*\b(?:machine learning|ml)\b/,
      responses: [
        "Artificial intelligence is the broader goal of machines performing intelligent tasks. Machine learning is a method that learns patterns from data, and generative AI is a specialized machine-learning approach that creates content.",
        "AI includes rule-based and learning systems. ML learns from examples, while deep learning uses neural networks and GenAI generates new content."
      ]
    },
    {
      intent: "llm",
      pattern: /\b(?:what is|explain|tell me about)\b.*\b(?:llm|large language model|language models)\b|\blarge language models?\b/,
      responses: [
        "A large language model is a neural network trained on large text datasets to predict and generate language. It can summarize, translate, answer questions, and help write code.",
        "LLMs learn statistical patterns in text and generate a response one token at a time. Their output depends on training data and the prompt."
      ]
    },
    {
      intent: "prompt",
      pattern: /\b(?:prompt|prompt engineering)\b|\b(?:how do i|how to|tips for)\b.*\b(?:prompts?|ask ai)\b/,
      responses: [
        "An effective prompt states the task, context, constraints, and desired format. For example: “Summarize this text in five bullets for a beginner.”",
        "Prompt engineering means designing instructions and examples to improve a model’s result. Be specific, give relevant context, and validate the output."
      ]
    },
    {
      intent: "hallucination",
      pattern: /\b(?:hallucination|hallucinations|hallucinate|make up facts|false information)\b/,
      responses: [
        "An AI hallucination is a confident but incorrect or unsupported answer. Reduce risk with retrieval, citations, low-temperature settings, and human review.",
        "Hallucinations happen because generative models predict plausible text rather than verifying facts. Check important claims against trusted sources."
      ]
    },
    {
      intent: "fine_tuning",
      pattern: /\bfine[- ]?tuning\b|\b(?:train|customize)\b.*\b(?:model|llm)\b/,
      responses: [
        "Fine-tuning adjusts a pretrained model using a curated task-specific dataset. It can improve style or task behavior but is not usually a substitute for grounding facts.",
        "Fine-tuning is typically used when prompt instructions and examples are insufficient. It requires quality data and evaluation to avoid degrading the model."
      ]
    },
    {
      intent: "rag",
      pattern: /\b(?:rag|retrieval augmented generation|retrieval-augmented generation)\b/,
      responses: [
        "RAG retrieves relevant documents and adds them to the prompt, helping a model answer with external or private knowledge while providing sources.",
        "Retrieval-Augmented Generation combines search with generation. Documents are retrieved, then a model uses them as context to produce an answer."
      ]
    },
    {
      intent: "embeddings",
      pattern: /\b(?:embedding|embeddings|vector)\b/,
      responses: [
        "Embeddings are numerical representations of text or other data. Similar meanings usually have similar vectors, so they support search, clustering, and RAG.",
        "An embedding places content in a multi-dimensional vector space. It helps systems find semantically related information."
      ]
    },
    {
      intent: "transformer",
      pattern: /\b(?:transformer|transformers|attention mechanism)\b/,
      responses: [
        "A Transformer is a neural-network architecture that uses attention to relate information across a sequence. It is the foundation of many modern language and vision models.",
        "Transformers process inputs as tokens and use attention to weigh relationships between them. They scale well and support many GenAI tasks."
      ]
    },
    {
      intent: "genai_examples",
      pattern: /\b(?:example|examples|use cases?|applications?|uses?)\b.*\b(?:generative ai|gen ai|genai)\b|\b(?:generative ai|gen ai|genai)\b.*\b(?:example|examples|use cases?|applications?|uses?)\b/,
      responses: [
        "GenAI examples include drafting text, summarizing documents, generating images, writing code, creating music, translating languages, and producing synthetic training data.",
        "Common applications are customer support assistants, document search, design prototyping, education tutors, software development, and media creation."
      ]
    },
    {
      intent: "genai_safety",
      pattern: /\b(?:safety|responsible|ethical|bias|privacy|risks?|security)\b.*\b(?:generative ai|gen ai|genai|ai|llm)\b|\b(?:ai|genai|llm)\b.*\b(?:bias|privacy|risk|security|safety)\b/,
      responses: [
        "Responsible GenAI use includes privacy protection, bias evaluation, prompt-injection defenses, human oversight, access controls, and clear disclosure.",
        "Key risks include hallucinations, biased outputs, leaked sensitive data, copyright issues, misuse, and security attacks. Use guardrails and test the system in its real context."
      ]
    },
    {
      intent: "goodbye",
      pattern: /\b(?:bye|goodbye|farewell|exit|quit|see you)\b/,
      responses: [
        "It was lovely chatting with you. Take care, and have a wonderful day!",
        "Goodbye for now! Thanks for stopping by, and take care.",
        "See you next time! I hope the rest of your day goes well."
      ]
    },
    {
      intent: "wellbeing",
      pattern: /\bhow are you\b|\bhow(?:'s| is) it going\b/,
      responses: [
        "Thanks for asking! I’m doing well and ready to help. How are you?",
        "That’s kind of you to ask. I’m here and happy to chat!",
        "I’m doing great, thank you! What would you like to talk about?"
      ]
    },
    {
      intent: "name",
      pattern: /\b(?:what is|what's|who is|who's) your name\b|\b(?:tell me|share) your name\b/,
      responses: [
        "I’m AKI's bot. It’s nice to meet you!",
        "You can call me AKI's bot. How can I help today?",
        "My name is AKI's bot. I’m glad we’re chatting!"
      ]
    },
    {
      intent: "capabilities",
      pattern: /\bwhat can you do\b|\bhow can you help\b|\bwhat do you know\b/,
      responses: [
        "I’m a rule-based bot with common questions and GenAI knowledge. I can discuss LLMs, prompts, hallucinations, RAG, embeddings, fine-tuning, Transformers, examples, and responsible AI.",
        "I’m a rule-based bot with knowledge of AI and GenAI. Ask me to explain LLMs, prompt engineering, RAG, embeddings, or the difference between AI and ML.",
        "I can help with common chatbot questions and beginner GenAI concepts, and I remember the topic of our recent conversation."
      ]
    },
    {
      intent: "thanks",
      pattern: /\bthank(?:s| you)?\b|\bappreciate it\b/,
      responses: [
        "You’re very welcome! I’m happy to help.",
        "It’s my pleasure. Let me know if there’s anything else you’d like to ask.",
        "You’re welcome! I hope you have a lovely day."
      ]
    },
    {
      intent: "greeting",
      pattern: /\b(?:hi|hello|hey|greetings)\b/,
      responses: [
        "Hello! It’s nice to hear from you. How can I help?",
        "Hi there! What would you like to chat about?",
        "Hey! I hope you’re having a good day. What’s on your mind?"
      ]
    }
  ];

  const fallbackResponses = [
    "I’m not sure I know the answer to that yet, but I’d be glad to try. Could you share a little more detail?",
    "I don’t have a rule for that question yet. Would you mind rephrasing it or giving me a bit more context?",
    "I’m sorry, I don’t know that one just yet. Tell me a little more about what you mean, and I’ll do my best."
  ];

  const responseIndexes = new Map();
  let fallbackIndex = 0;
  const memory = [];
  let lastIntent = null;

  function nextResponse(intent, responses) {
    const index = responseIndexes.get(intent) || 0;
    responseIndexes.set(intent, (index + 1) % responses.length);
    return responses[index];
  }

  function getResponse(message) {
    const rawMessage = String(message ?? "").trim();
    const normalizedMessage = correctMisspellings(rawMessage.toLowerCase());

    if (!normalizedMessage) {
      return "Please type a message when you’re ready, and I’ll do my best to help.";
    }

    let effectiveMessage = normalizedMessage;
    let directRule = rules.find((rule) => rule.pattern.test(normalizedMessage));
    const followUp = /\b(?:more|explain|example|examples|it|that|why|how)\b/.test(normalizedMessage);
    if (!directRule && followUp && lastIntent) {
      const topicLabels = {
        genai_definition: "generative ai",
        ai_vs_ml: "artificial intelligence and machine learning",
        llm: "large language models",
        prompt: "prompt engineering",
        hallucination: "ai hallucinations",
        fine_tuning: "fine-tuning",
        rag: "retrieval augmented generation",
        embeddings: "embeddings",
        transformer: "transformers",
        genai_examples: "generative ai examples",
        genai_safety: "responsible ai"
      };
      effectiveMessage = `${normalizedMessage} ${topicLabels[lastIntent] || ""}`;
    }

    const matchedRule = directRule || rules.find((rule) => rule.pattern.test(effectiveMessage));
    let response;
    if (matchedRule) {
      response = nextResponse(matchedRule.intent, matchedRule.responses);
      lastIntent = matchedRule.intent;
    } else {
      response = fallbackResponses[fallbackIndex];
      fallbackIndex = (fallbackIndex + 1) % fallbackResponses.length;
    }

    memory.push({ role: "user", text: rawMessage });
    memory.push({ role: "bot", text: response });
    if (memory.length > 20) memory.splice(0, memory.length - 20);
    return response;
  }

  function clearMemory() {
    memory.length = 0;
    lastIntent = null;
  }

  function getHistory() {
    return memory.map((turn) => ({ ...turn }));
  }

  return Object.freeze({ getResponse, getHistory, clearMemory });
});
