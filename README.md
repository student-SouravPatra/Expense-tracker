# 💰 Expense Tracker

> **Built by a Top 1% Developer** | Professional-grade expense tracking application implemented using the **Vibe Coding** methodology — one feature at a time, with full understanding of every line of code.

[![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)](https://developer.mozilla.org/en-US/docs/Web/HTML)
[![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)](https://developer.mozilla.org/en-US/docs/Web/CSS)
[![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)](https://developer.mozilla.org/en-US/docs/Web/JavaScript)
[![GitHub Pages](https://img.shields.io/badge/GitHub_Pages-222222?style=for-the-badge&logo=GitHubPages&logoColor=white)](https://pages.github.com/)
[![Vibe Coding](https://img.shields.io/badge/Methodology-Vibe%20Coding-purple?style=for-the-badge)](https://github.com/student-SouravPatra)

---

## 🎯 Overview

A clean, responsive, and production-ready expense tracker that allows users to log daily expenses, categorize them, view running totals, and persist data across browser sessions. Built following the **one-feature-a-day** method from the Vibe Coding Guide by [@codingdil](https://instagram.com/codingdil).

This is not just a tutorial project — it's implemented with professional code quality, clean architecture, and deployment-ready structure.

---

## 🚀 Features

| # | Feature | Status | Description |
|---|---------|--------|-------------|
| 1 | **Add Expense** | ✅ Complete | Type item name and amount, instantly add to tracking list |
| 2 | **Categories** | ✅ Complete | Organize expenses by Food, Travel, Books, or Other |
| 3 | **Running Total** | ✅ Complete | Automatic calculation of total spending |
| 4 | **Data Persistence** | ✅ Complete | Expenses saved in browser (localStorage) — survive page refresh |
| 5 | **Input Validation** | ✅ Complete | Rejects empty items, negative amounts, and invalid inputs |
| 6 | **Responsive Design** | ✅ Complete | Mobile-friendly layout that works on all screen sizes |
| 7 | **Clean UI/UX** | ✅ Complete | Modern card-based interface with intuitive interactions |

---

## 🛠️ Tech Stack

```
Frontend:  HTML5 | CSS3 | Vanilla JavaScript (ES6)
Storage:   Browser localStorage
Deployment: GitHub Pages
Methodology: Vibe Coding — One Feature a Day
Version Control: Git + GitHub
```

---

## 📁 Project Structure

```
expense-tracker/
├── .github/
│   └── workflows/              # CI/CD pipelines (future)
├── index.html                  # Semantic HTML5 structure
├── style.css                   # Modular, maintainable CSS
├── script.js                   # Clean, commented JavaScript logic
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

### Deploy on GitHub Pages (Free Hosting)

1. Go to your repository on GitHub
2. Click **Settings** → **Pages** (left sidebar)
3. Under **Build and deployment** → **Source**, select **Deploy from a branch**
4. Choose **branch: `main`** and **folder: `/ (root)`**
5. Click **Save**
6. Your site goes live at: `https://student-souravpatra.github.io/expense-tracker/`

---

## 🧠 Development Methodology: Vibe Coding

This project follows the **One Feature a Day** method from the Vibe Coding Guide:

```
Day 1: Add expense, see list, see total      → ✅ Done
Day 2: Categories (food, travel, books)      → ✅ Done
Day 3: Data stays after refresh (localStorage) → ✅ Done
Day 4: Login                                 → 🔜 Next
Day 5: Dark mode                             → 🔜 Next
Day 6: Category chart                        → 🔜 Next
Day 7: AI summary ("Where did my money go?") → 🔜 Next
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

## 🧪 Testing

### Manual Test Checklist

- [ ] Add an expense → appears in list
- [ ] Add multiple expenses → total updates correctly
- [ ] Select different categories → category shows in list
- [ ] Refresh page → expenses still there (localStorage)
- [ ] Enter negative amount → shows validation error
- [ ] Leave item empty → shows validation error
- [ ] Leave amount empty → shows validation error
- [ ] Press Add button twice → creates two separate entries

### Browser Compatibility

| Browser | Status |
|---------|--------|
| Chrome | ✅ Fully supported |
| Firefox | ✅ Fully supported |
| Safari | ✅ Fully supported |
| Edge | ✅ Fully supported |
| Mobile browsers | ✅ Responsive design |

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

---

> *"Pick one idea and build day 1 today."* — @codingdil

**Built with ❤️ using Vibe Coding | Deployed on GitHub Pages**