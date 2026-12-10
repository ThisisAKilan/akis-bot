# AKI's bot

A friendly, lightweight rule-based chatbot built with HTML, CSS, and JavaScript.

The chatbot runs entirely in the browser. No installation, API key, backend, or network connection is required.

## Run locally

Open [index.html](index.html) directly in a browser.

For a local web server, run:

```sh
python -m http.server 8000
```

Then visit: **http://localhost:8000**

## What it can do

- Greets users and replies to common questions
- Responds to thanks and goodbyes
- Matches text without regard to letter case
- Uses whole-word matching
- Rotates replies for recognized topics
- Handles unknown messages and blank input
- Keeps the conversation private in the browser
- Remembers recent turns and can answer follow-up questions
- Tolerates common misspellings in known AI and chatbot words
- Answers beginner Generative AI and AI questions

## Test

With Node.js installed, run:

```sh
node --test
```

## Customize

Add or edit reply rules in [chatbot.js](chatbot.js).
