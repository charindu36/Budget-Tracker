# 💰 Budget Tracker

A simple, clean, and responsive **Budget Tracker** web app that lets you manage your personal finances by adding, editing, and deleting income and expense transactions — with your balance calculated automatically.

---

## 🚀 Features

- ✅ Add income and expense transactions
- ✏️ Edit existing transactions
- 🗑️ Delete transactions
- 💵 Real-time balance calculation
- 💾 Persistent storage using `localStorage` (data survives page refresh)
- 📱 Responsive and minimal UI

---

## 🛠️ Tech Stack

| Technology | Purpose |
|---|---|
| HTML5 | Structure / markup |
| CSS3 | Styling and layout |
| Vanilla JavaScript | Logic and DOM manipulation |
| Font Awesome 7 | Icons (edit & delete buttons) |
| Google Fonts | Typography (Lato, Red Hat Display) |
| localStorage | Client-side data persistence |

---

## 📁 Project Structure

```
budget-tracker/
├── index.html      # Main HTML structure
├── style.css       # Styles and layout
└── script.js       # App logic and localStorage handling
```

---

## ⚙️ How It Works

1. **Add a Transaction** — Enter a name, select Income or Expense, and enter an amount, then click **Save Transaction**.
2. **Balance Updates Automatically** — The balance at the top reflects the sum of all income minus all expenses.
3. **Edit a Transaction** — Click the ✏️ icon on any transaction to load it back into the form. A **Cancel** button appears to discard changes.
4. **Delete a Transaction** — Click the 🗑️ icon to permanently remove a transaction.
5. **Data Persists** — All transactions are saved to `localStorage` so they remain after a page refresh.

---

## 🖥️ Getting Started

No build tools or dependencies required. Just open the project in your browser:

1. Clone or download the repository.
2. Open `index.html` in any modern web browser.

---

## 📌 Notes

- The currency symbol defaults to `Rs` and is stored in `localStorage`.
- Transactions with an empty name or amount ≤ 0 will trigger a validation alert.
- The app uses vanilla JavaScript — no frameworks or libraries needed beyond Font Awesome for icons.

---

## 📄 License

MIT
