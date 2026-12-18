# Vibe Coding Prompts — Expense Tracker

Copy and paste these prompts with your AI tool (Claude Code, GitHub Copilot, or Google Antigravity).
Follow the **one feature a day** method: one prompt per feature, wait for the AI, read the code, test it, then move on.

---

## Day 1 — Plan First (before writing code)

> "Before writing code, tell me your plan in 5 steps and which files you will change. Wait for my OK."

**Goal:** Get the AI to explain its approach before it touches any file. You approve or correct the plan first.

---

## Day 1 — Build the basic version

> "Make a simple expense tracker with HTML, CSS and JavaScript. I type the item and the amount, and it shows the list and the total. Keep it in 3 files (index.html, style.css, script.js) and add comments a beginner can follow."

**Goal:** A working first version with one feature: add expense → see list → see total.

---

## Day 2 — Add categories

> "Add categories (food, travel, books) with a dropdown. Don't change anything else."

**Goal:** Add one small feature without breaking the existing code.

---

## Day 3 — Save after refresh

> "Add a way to save expenses so they stay after I refresh the page. Keep the change small and tell me how to test it."

**Goal:** Use localStorage (browser storage) so data persists.

---

## Day 4 — Login

> "Add a login page. Keep the change small and tell me how to test it."

**Goal:** Learn how apps know who you are.

---

## Day 5 — Dark mode

> "Add a dark mode toggle. Keep the change small and tell me how to test it."

**Goal:** Learn CSS and how to switch styles.

---

## Day 6 — Category chart

> "Add a chart showing spending by category. Keep the change small and tell me how to test it."

**Goal:** Learn to use a library someone else wrote.

---

## Day 7 — AI summary

> "Add an AI summary feature: 'Where did my money go this month?' in two lines. Use the Gemini API with the key kept in a .env file on the backend, never in the frontend."

**Goal:** Learn to call an AI from your app (page 7 of the guide).

---

## When You Get an Error

> "I got this error: [paste the full error message]. Explain what it means in simple words, then fix it."

**Goal:** Understand the error, not just make it disappear.

---

## After Every Feature

### 1. Ask the AI to explain the change
> "Explain what you changed and why, as if I know only basic C."

**Rule:** Don't move on until it makes sense to you.

### 2. Change one small thing yourself
Change a colour, a message, or a limit — without AI — so you know where things live.

### 3. Test edge cases
> "List 5 ways a user could break this feature, then make sure each one is handled."

**Examples:** Type a minus number, leave a box empty, press the button twice, enter a very long name.

### 4. Check the AI's work
> "Read the code you just wrote and find any bugs or bad ideas in it."

### 5. Save to GitHub
> "Commit this with a clear message and push it."

---

## Learning Prompts (use weekly)

### Understand the code
> "Explain this file line by line. I know basic C and a little JavaScript."

### Practice without AI
> "Give me a tiny exercise based on this code that I should solve myself, without AI."

### Publish online
> "Help me upload this to GitHub and publish it online, step by step."

---

## Hinglish works too

> "Ek basic expense tracker bana do"

What matters is being clear about what you want and how big the change should be.

---

## How to use with your AI tool

| Tool | How to paste |
|------|-------------|
| Claude Code | Type the prompt in the terminal or chat |
| GitHub Copilot | Open Copilot Chat in VS Code, paste the prompt |
| Google Antigravity | Paste in the Antigravity chat or terminal |

---

## Day 1 Checklist

- [ ] index.html, style.css, script.js created in D:\Opencode\expense-tracker\
- [ ] Open index.html in your browser
- [ ] Add an expense → see it in the list
- [ ] Add another expense → total updates
- [ ] Try to break it (minus number, empty box)
- [ ] Ask AI to explain the code line by line
- [ ] Change one small thing yourself (e.g. button colour)
- [ ] Commit and push to GitHub
