# 💰 Expense Tracker

> **Built by a Top 1% Developer** | Professional-grade expense tracking application implemented using the **Vibe Coding** methodology — one feature at a time, with full understanding of every line of code.

[![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)](https://developer.mozilla.org/en-US/docs/Web/HTML)
[![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)](https://developer.mozilla.org/en-US/docs/Web/CSS)
[![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)](https://developer.mozilla.org/en-US/docs/Web/JavaScript)
[![Chart.js](https://img.shields.io/badge/Chart.js-FF6384?style=for-the-badge&logo=chartdotjs&logoColor=white)](https://www.chartjs.org/)
[![GitHub Pages](https://img.shields.io/badge/GitHub_Pages-222222?style=for-the-badge&logo=GitHubPages&logoColor=white)](https://pages.github.com/)
[![Vibe Coding](https://img.shields.io/badge/Methodology-Vibe%20Coding-purple?style=for-the-badge)](https://github.com/student-SouravPatra)

---

## 🎯 Overview

A clean, responsive, and production-ready expense tracker with **user login, dark mode, category charts, and AI-powered spending insights**. Built following the **one-feature-a-day** method from the Vibe Coding Guide by [@codingdil](https://instagram.com/codingdil).

This is a complete, deployable project with professional code quality, clean architecture, and all 7 days of features implemented.

---

## 🚀 Features (All 7 Days Complete)

| # | Feature | Day | Status | Description |
|---|---------|-----|--------|-------------|
| 1 | **Add Expense** | Day 1 | ✅ Complete | Type item name and amount, instantly add to tracking list |
| 2 | **Categories** | Day 2 | ✅ Complete | Organize by Food, Travel, Books, or Other with emojis |
| 3 | **Data Persistence** | Day 3 | ✅ Complete | Per-user localStorage — survives refresh, separate data per user |
| 4 | **Login System** | Day 4 | ✅ Complete | User authentication with localStorage, multi-user support |
| 5 | **Dark Mode** | Day 5 | ✅ Complete | Toggle between light/dark themes, persisted in browser |
| 6 | **Category Chart** | Day 6 | ✅ Complete | Doughnut chart showing spending by category (Chart.js) |
| 7 | **AI Summary** | Day 7 | ✅ Complete | Smart spending insights and recommendations |

---

## 🛠️ Tech Stack

```
Frontend:  HTML5 | CSS3 | Vanilla JavaScript (ES6)
Charts:    Chart.js (via CDN)
Storage:   Browser localStorage (per-user)
Deployment: GitHub Pages
Methodology: Vibe Coding — One Feature a Day
Version Control: Git + GitHub
```

---

## 📁 Project Structure

```
expense-tracker/
├── index.html                  # Semantic HTML5 (login, header, form, chart, AI card, list)
├── style.css                   # Modular CSS with light/dark theme variables
├── script.js                   # All 7 days of logic (auth, theme, chart, AI, CRUD)
├── prompts.md                  # Vibe Coding AI prompts for every stage
├── .gitignore                  # Git ignore rules
└── README.md                   # Project documentation (this file)
```

---

## 🏃‍♂️ Quick Start

### Run Locally

```bash
# Clone the repository
git clone https://github.com/student-SouravPatra/expense-tracker.git

# Navigate to project folder
cd expense-tracker

# Open in browser
start index.html          # Windows
open index.html           # macOS
xdg-open index.html       # Linux
```

Or simply double-click `index.html` — no build step, no dependencies, no server required.

### Live Demo

🌐 **https://student-souravpatra.github.io/expense-tracker/**

---

## 🧠 Development Methodology: Vibe Coding

This project follows the **One Feature a Day** method:

```
Day 1: Add expense, see list, see total      → ✅ Done
Day 2: Categories (food, travel, books)      → ✅ Done
Day 3: Data stays after refresh (localStorage) → ✅ Done
Day 4: Login system (multi-user)              → ✅ Done
Day 5: Dark mode toggle (persisted)           → ✅ Done
Day 6: Category chart (Chart.js)              → ✅ Done
Day 7: AI summary (spending insights)         → ✅ Done
```

### The 4-Step Rule (applied after every feature):

1. **Run it and try to break it** — Test edge cases (minus numbers, empty boxes, double-click)
2. **Ask the AI to explain the change** — Never move on until you understand every line
3. **Change one small thing yourself** — Modify a color, message, or limit without AI
4. **Save to GitHub** — Commit with a clear message and push

---

## 📋 Copy-Paste Prompts (from Vibe Coding Guide)

See `prompts.md` for ready-to-use AI prompts for every stage:

| When | Prompt |
|------|--------|
| **Plan first** | `"Before writing code, tell me your plan in 5 steps and which files you will change. Wait for my OK."` |
| **Build feature** | `"Add (feature). Keep the change small and tell me how to test it."` |
| **Fix error** | `"I got this error: (paste it). Explain what it means in simple words, then fix it."` |
| **Understand code** | `"Explain this file line by line. I know basic C and a little JavaScript."` |
| **Test edge cases** | `"List 5 ways a user could break this feature, then make sure each one is handled."` |
| **Check AI work** | `"Read the code you just wrote and find any bugs or bad ideas in it."` |
| **Publish online** | `"Help me upload this to GitHub and publish it online, step by step."` |

---

## 🧪 Testing Checklist

- [ ] Login with any username → app loads with user-specific data
- [ ] Add an expense → appears in list, total updates
- [ ] Add multiple expenses → total calculates correctly
- [ ] Select different categories → category shows with emoji
- [ ] Refresh page → expenses still there (localStorage)
- [ ] Logout and login with different user → separate data
- [ ] Toggle dark mode → theme changes and persists
- [ ] View chart → doughnut chart shows spending by category
- [ ] AI summary → smart insight based on your spending
- [ ] Enter negative amount → validation error
- [ ] Leave item empty → validation error

---

## 👨‍💻 Author

**Sourav Patra**  
Aspiring Top 1% Developer | Coder | Builder

- 🌐 GitHub: [@student-SouravPatra](https://github.com/student-SouravPatra)
- 📱 Instagram: [@codingdil](https://instagram.com/codingdil)

---

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

---

## 🏆 Why This Project Stands Out

| Typical Tutorial Project | This Project |
|-------------------------|--------------|
| Copied from a video | Built from scratch with understanding |
| 2,000 lines you can't read | Clean, commented, readable code |
| Breaks on first bug | Tested edge cases, validation built-in |
| Not deployed | Live on GitHub Pages |
| No methodology | Follows proven One-Feature-a-Day method |
| Single feature | All 7 days complete: login, dark mode, chart, AI |

---

> *"Pick one idea and build day 1 today."* — @codingdil

**Built with ❤️ using Vibe Coding | Deployed on GitHub Pages | Top 1% Developer Implementation**